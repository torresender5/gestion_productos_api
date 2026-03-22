import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { UpdateInvoiceStatusDto, PaginationQueryDto } from '@/modules/invoices/dto';
import { Invoice } from '@prisma/client';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  async generateFromSale(saleId: string): Promise<Invoice> {
    const sale = await this.prisma.sale.findUnique({
      where: { id: saleId },
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!sale) {
      throw new NotFoundException(`Venta con ID ${saleId} no encontrada`);
    }

    const existingInvoice = await this.prisma.invoice.findUnique({
      where: { saleId },
    });

    if (existingInvoice) {
      throw new ConflictException('Esta venta ya tiene una factura generada');
    }

    const lastInvoice = await this.prisma.invoice.findFirst({
      orderBy: { createdAt: 'desc' },
    });

    let nextNumber = 1;
    if (lastInvoice) {
      const lastNumber = parseInt(lastInvoice.invoiceNumber.split('-')[2], 10);
      nextNumber = lastNumber + 1;
    }

    const currentYear = new Date().getFullYear();
    const invoiceNumber = `INV-${currentYear}-${nextNumber.toString().padStart(4, '0')}`;

    return this.prisma.invoice.create({
      data: {
        invoiceNumber,
        saleId: sale.id,
        clientId: sale.clientId,
        subtotal: sale.subtotal,
        tax: sale.tax,
        total: sale.total,
        status: sale.paymentStatus,
        clientDocument: sale.client.document,
        clientAddress: sale.client.address,
      },
      include: {
        client: true,
        sale: {
          include: {
            items: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll(query: PaginationQueryDto) {
    const { page = 1, limit = 10, status } = query;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (status) {
      where.status = status;
    }

    const [data, total] = await Promise.all([
      this.prisma.invoice.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          client: true,
          sale: {
            include: {
              items: {
                include: {
                  product: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.invoice.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Invoice> {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
      include: {
        client: true,
        sale: {
          include: {
            items: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    if (!invoice) {
      throw new NotFoundException(`Factura con ID ${id} no encontrada`);
    }

    return invoice;
  }

  async updateStatus(id: string, updateDto: UpdateInvoiceStatusDto): Promise<Invoice> {
    const invoice = await this.prisma.invoice.findUnique({
      where: { id },
    });

    if (!invoice) {
      throw new NotFoundException(`Factura con ID ${id} no encontrada`);
    }

    return this.prisma.invoice.update({
      where: { id },
      data: { status: updateDto.status },
      include: {
        client: true,
        sale: {
          include: {
            items: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });
  }
}

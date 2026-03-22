import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreateSaleDto, UpdateSaleDto, PaginationQueryDto } from '@/modules/sales/dto';
import { Sale } from '@prisma/client';
import { PaymentStatus } from '@prisma/client';

const TAX_RATE = 0.08;

@Injectable()
export class SalesService {
  constructor(private prisma: PrismaService) {}

  async create(createSaleDto: CreateSaleDto): Promise<Sale> {
    const client = await this.prisma.client.findUnique({
      where: { id: createSaleDto.clientId },
    });

    if (!client) {
      throw new NotFoundException('Cliente no encontrado');
    }

    for (const item of createSaleDto.items) {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new NotFoundException(`Producto con ID ${item.productId} no encontrado`);
      }

      if (product.stock < item.quantity) {
        throw new BadRequestException(
          `Stock insuficiente para el producto ${product.name}. Disponible: ${product.stock}`,
        );
      }
    }

    const subtotal = createSaleDto.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    const sale = await this.prisma.sale.create({
      data: {
        clientId: createSaleDto.clientId,
        subtotal,
        tax,
        total,
        paymentStatus: createSaleDto.paymentStatus ?? PaymentStatus.PENDING,
        items: {
          create: createSaleDto.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.quantity * item.unitPrice,
          })),
        },
      },
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    for (const item of createSaleDto.items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });
    }

    return sale;
  }

  async findAll(query: PaginationQueryDto) {
    const { page = 1, limit = 10, paymentStatus } = query;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (paymentStatus) {
      where.paymentStatus = paymentStatus;
    }

    const [data, total] = await Promise.all([
      this.prisma.sale.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          client: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
      this.prisma.sale.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Sale> {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
        invoice: true,
      },
    });

    if (!sale) {
      throw new NotFoundException(`Venta con ID ${id} no encontrada`);
    }

    return sale;
  }

  async update(id: string, updateSaleDto: UpdateSaleDto): Promise<Sale> {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
    });

    if (!sale) {
      throw new NotFoundException(`Venta con ID ${id} no encontrada`);
    }

    return this.prisma.sale.update({
      where: { id },
      data: updateSaleDto,
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async markAsPaid(id: string): Promise<Sale> {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
    });

    if (!sale) {
      throw new NotFoundException(`Venta con ID ${id} no encontrada`);
    }

    return this.prisma.sale.update({
      where: { id },
      data: { paymentStatus: PaymentStatus.PAID },
      include: {
        client: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async remove(id: string): Promise<void> {
    const sale = await this.prisma.sale.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!sale) {
      throw new NotFoundException(`Venta con ID ${id} no encontrada`);
    }

    for (const item of sale.items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      });
    }

    await this.prisma.sale.delete({
      where: { id },
    });
  }
}

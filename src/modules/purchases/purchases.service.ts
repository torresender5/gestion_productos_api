import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/prisma/prisma.service';
import { CreatePurchaseDto, UpdatePurchaseDto, PaginationQueryDto } from '@/modules/purchases/dto';
import { Purchase } from '@prisma/client';
import { PaymentStatus } from '@prisma/client';

@Injectable()
export class PurchasesService {
  constructor(private prisma: PrismaService) {}

  async create(createPurchaseDto: CreatePurchaseDto): Promise<Purchase> {
    const supplier = await this.prisma.supplier.findUnique({
      where: { id: createPurchaseDto.supplierId },
    });

    if (!supplier) {
      throw new NotFoundException('Proveedor no encontrado');
    }

    for (const item of createPurchaseDto.items) {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new NotFoundException(`Producto con ID ${item.productId} no encontrado`);
      }
    }

    const total = createPurchaseDto.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );

    return this.prisma.purchase.create({
      data: {
        supplierId: createPurchaseDto.supplierId,
        total,
        paymentStatus: createPurchaseDto.paymentStatus ?? PaymentStatus.PENDING,
        items: {
          create: createPurchaseDto.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            subtotal: item.quantity * item.unitPrice,
          })),
        },
      },
      include: {
        supplier: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async findAll(query: PaginationQueryDto) {
    const { page = 1, limit = 10, paymentStatus } = query;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (paymentStatus) {
      where.paymentStatus = paymentStatus;
    }

    const [data, total] = await Promise.all([
      this.prisma.purchase.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          supplier: true,
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
      this.prisma.purchase.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Purchase> {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
      include: {
        supplier: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!purchase) {
      throw new NotFoundException(`Compra con ID ${id} no encontrada`);
    }

    return purchase;
  }

  async update(id: string, updatePurchaseDto: UpdatePurchaseDto): Promise<Purchase> {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
    });

    if (!purchase) {
      throw new NotFoundException(`Compra con ID ${id} no encontrada`);
    }

    return this.prisma.purchase.update({
      where: { id },
      data: updatePurchaseDto,
      include: {
        supplier: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async markAsPaid(id: string): Promise<Purchase> {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
    });

    if (!purchase) {
      throw new NotFoundException(`Compra con ID ${id} no encontrada`);
    }

    return this.prisma.purchase.update({
      where: { id },
      data: { paymentStatus: PaymentStatus.PAID },
      include: {
        supplier: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });
  }

  async remove(id: string): Promise<void> {
    const purchase = await this.prisma.purchase.findUnique({
      where: { id },
    });

    if (!purchase) {
      throw new NotFoundException(`Compra con ID ${id} no encontrada`);
    }

    await this.prisma.purchase.delete({
      where: { id },
    });
  }
}

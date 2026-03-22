import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { PrismaModule } from '@/prisma';
import { AuthModule } from '@/modules/auth';
import { ProductsModule } from '@/modules/products';
import { ClientsModule } from '@/modules/clients';
import { SuppliersModule } from '@/modules/suppliers';
import { PurchasesModule } from '@/modules/purchases';
import { SalesModule } from '@/modules/sales';
import { InvoicesModule } from '@/modules/invoices';
import { JwtAuthGuard } from '@/common/guards';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    ProductsModule,
    ClientsModule,
    SuppliersModule,
    PurchasesModule,
    SalesModule,
    InvoicesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}

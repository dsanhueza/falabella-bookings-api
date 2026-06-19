import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupplierEntity } from './entities/supplier.entity';
import { SupplierRepository } from './repositories/supplier.repository';
import { SupplierService } from './services/supplier.service';

@Module({
  imports: [TypeOrmModule.forFeature([SupplierEntity])],
  controllers: [],
  providers: [SupplierRepository, SupplierService],
  exports: [SupplierService],
})
export class SupplierModule {}

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SupplierEntity } from '../entities/supplier.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SupplierRepository {
  constructor(
    @InjectRepository(SupplierEntity)
    private readonly repository: Repository<SupplierEntity>,
  ) {}

  findByTaxId(taxId: string) {
    return this.repository.findOne({
      where: { taxId },
    });
  }
}

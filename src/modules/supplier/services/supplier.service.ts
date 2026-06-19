import { Injectable, NotFoundException } from '@nestjs/common';
import { SupplierRepository } from '../repositories/supplier.repository';
import { SupplierEntity } from '../entities/supplier.entity';

@Injectable()
export class SupplierService {
  constructor(private readonly supplierRepository: SupplierRepository) {}

  async findByTaxId(taxId: string): Promise<SupplierEntity> {
    // Busco y retorno el supplier
    const supplier = await this.supplierRepository.findByTaxId(taxId);

    // Si no existe tiro error not found.
    if (!supplier) {
      throw new NotFoundException(`El Supplier con id:${taxId} no existe.`);
    }

    return supplier;
  }
}

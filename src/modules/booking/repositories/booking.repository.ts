import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingFiltersDto } from '../dto/booking-filters.dto';
import { BookingRequestEntity } from '../entities/booking-request.entity';

@Injectable()
export class BookingRepository {
  constructor(
    @InjectRepository(BookingRequestEntity)
    private readonly repository: Repository<BookingRequestEntity>,
  ) {}

  save(booking: BookingRequestEntity): Promise<BookingRequestEntity> {
    return this.repository.save(booking);
  }

  findById(id: number): Promise<BookingRequestEntity | null> {
    return this.repository.findOne({
      where: { id, active: true },
      relations: {
        supplier: true,
        items: true,
      },
    });
  }

  findAll(filters: BookingFiltersDto): Promise<BookingRequestEntity[]> {
    // Query Builder para busquedas con filtros
    const query = this.repository
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.supplier', 'supplier')
      .leftJoinAndSelect('booking.items', 'items')
      .where('booking.active = :active', { active: true })
      .andWhere('supplier.taxId = :taxId', { taxId: filters.taxId });

    // Si viene el estado en los params cruzo la informacion para retornar en el select
    // Esto puede mejorar con algun handler o alguna estrategia mas elegante
    if (filters.status) {
      query.andWhere('booking.status = :status', { status: filters.status });
    }
    if (filters.freightMode) {
      query.andWhere('booking.freightMode = :freightMode', {
        freightMode: filters.freightMode,
      });
    }
    if (filters.dateFrom) {
      query.andWhere('booking.issueDate >= :dateFrom', {
        dateFrom: filters.dateFrom,
      });
    }
    if (filters.dateTo) {
      query.andWhere('booking.issueDate <= :dateTo', {
        dateTo: filters.dateTo,
      });
    }
    if (filters.bookingCode) {
      query.andWhere('booking.bookingCode = :bookingCode', {
        bookingCode: filters.bookingCode,
      });
    }

    return query.getMany();
  }
}

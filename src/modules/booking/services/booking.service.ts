import { Injectable, NotFoundException } from '@nestjs/common';
import { SupplierService } from 'src/modules/supplier/services/supplier.service';
import { BookingFiltersDto } from '../dto/booking-filters.dto';
import { ChangeBookingStatusDto } from '../dto/change-booking-status.dto';
import { CreateBookingDto } from '../dto/create-booking.dto';
import { UpdateBookingDto } from '../dto/update-booking.dto';
import { BookingItemEntity } from '../entities/booking-item.entity';
import { BookingRequestEntity } from '../entities/booking-request.entity';
import { BookingPolicy } from '../policies/booking.policy';
import { BookingRepository } from '../repositories/booking.repository';

@Injectable()
export class BookingService {
  constructor(
    private readonly bookingRepository: BookingRepository,
    private readonly supplierService: SupplierService,
    private readonly bookingPolicy: BookingPolicy,
  ) {}

  async create(dto: CreateBookingDto): Promise<BookingRequestEntity> {
    // Validamos que el property items venga con al menos 1 item
    this.bookingPolicy.hasItems(dto.items);

    // Validamos si las fechas concuerdan entre emision y expiracion
    this.bookingPolicy.validDates(dto.issueDate, dto.expirationDate);

    const supplier = await this.supplierService.findByTaxId(dto.taxId);

    const booking = new BookingRequestEntity();

    booking.bookingCode = dto.bookingCode;
    booking.issueDate = dto.issueDate;
    booking.expirationDate = dto.expirationDate;
    booking.currency = dto.currency;
    booking.incotermCode = dto.incotermCode;
    booking.freightMode = dto.freightMode;
    booking.originCountry = dto.originCountry;
    booking.destinationCountry = dto.destinationCountry;
    booking.fobValue = dto.fobValue;
    booking.supplier = supplier;
    booking.items = dto.items.map((itemDto) => {
      const item = new BookingItemEntity();

      item.sku = itemDto.sku;
      item.description = itemDto.description;
      item.quantity = itemDto.quantity;
      item.unitPrice = itemDto.unitPrice;
      item.totalAmount = itemDto.quantity * itemDto.unitPrice;

      return item;
    });

    return this.bookingRepository.save(booking);
  }

  async findAll(filters: BookingFiltersDto): Promise<BookingRequestEntity[]> {
    return await this.bookingRepository.findAll(filters);
  }

  async findById(id: number) {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new NotFoundException(
        `El booking request con id:${id} no existe en la base de datos.`,
      );
    }

    return booking;
  }

  async update(
    id: number,
    dto: UpdateBookingDto,
  ): Promise<BookingRequestEntity> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new NotFoundException(
        `El booking request con id:${id} no existe en la base de datos.`,
      );
    }

    this.bookingPolicy.canUpdate(booking);

    const issueDate = dto.issueDate ?? booking.issueDate;
    const expirationDate = dto.expirationDate ?? booking.expirationDate;

    this.bookingPolicy.validDates(issueDate, expirationDate);

    booking.issueDate = issueDate;
    booking.expirationDate = expirationDate;

    if (dto.currency !== undefined) {
      booking.currency = dto.currency;
    }
    if (dto.fobValue !== undefined) {
      booking.fobValue = dto.fobValue;
    }

    return this.bookingRepository.save(booking);
  }

  async changeStatus(
    id: number,
    dto: ChangeBookingStatusDto,
  ): Promise<BookingRequestEntity> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new NotFoundException(
        `El booking request con id:${id} no existe en la base de datos.`,
      );
    }

    this.bookingPolicy.canStatusTransition(booking.status, dto.status);

    booking.status = dto.status;

    return this.bookingRepository.save(booking);
  }

  async softDelete(id: number): Promise<void> {
    const booking = await this.bookingRepository.findById(id);

    if (!booking) {
      throw new NotFoundException(
        `El booking request con id:${id} no existe en la base de datos.`,
      );
    }

    this.bookingPolicy.canDelete(booking);

    booking.active = false;

    await this.bookingRepository.save(booking);
  }
}

import { NotFoundException } from '@nestjs/common';
import { BookingStatus } from '../enums/booking-status.enum';
import { FreightMode } from '../enums/freight-mode.enum';
import { IncotermCode } from '../enums/incoterm-code.enum';
import { BookingService } from './booking.service';

describe('BookingService', () => {
  let service: BookingService;

  const bookingRepository = {
    save: jest.fn(),
    findAll: jest.fn(),
    findById: jest.fn(),
  };

  const supplierService = {
    findByTaxId: jest.fn(),
  };

  const bookingPolicy = {
    hasItems: jest.fn(),
    validDates: jest.fn(),
    canUpdate: jest.fn(),
    canDelete: jest.fn(),
    canStatusTransition: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    service = new BookingService(
      bookingRepository as never,
      supplierService as never,
      bookingPolicy as never,
    );
  });

  const createDto = {
    bookingCode: 'BOOK-001',
    taxId: '12345678-1',
    issueDate: '2026-06-19',
    expirationDate: '2026-06-30',
    currency: 'CLP',
    incotermCode: IncotermCode.FOB,
    freightMode: FreightMode.SEA,
    originCountry: 'China',
    destinationCountry: 'Chile',
    fobValue: 1000,
    items: [
      {
        sku: 'SKU-001',
        description: 'Item test',
        quantity: 2,
        unitPrice: 2000,
      },
    ],
  };

  it('crear un booking request y calcular el totalAmount', async () => {
    supplierService.findByTaxId.mockResolvedValue({
      id: 1,
      taxId: createDto.taxId,
    });

    bookingRepository.save.mockImplementation((booking) =>
      Promise.resolve({
        ...booking,
        id: 1,
      }),
    );

    const result = await service.create(createDto);

    expect(bookingPolicy.hasItems).toHaveBeenCalledWith(createDto.items);
    expect(bookingPolicy.validDates).toHaveBeenCalledWith(
      createDto.issueDate,
      createDto.expirationDate,
    );
    expect(supplierService.findByTaxId).toHaveBeenCalledWith(createDto.taxId);
    expect(result.items[0].totalAmount).toBe(4000);
  });

  it('retornar lista de resultados con query filters', async () => {
    const filters = {
      taxId: '12345678-1',
      status: BookingStatus.DRAFT,
    };

    bookingRepository.findAll.mockResolvedValue({ id: 1 });

    const result = await service.findAll(filters);

    expect(bookingRepository.findAll).toHaveBeenCalledWith(filters);
    expect(result).toEqual({ id: 1 });
  });

  it('genera NotFoundExpection cuando no encuentra un booking con findById', async () => {
    bookingRepository.findById.mockResolvedValue(null);
    await expect(service.findById(111)).rejects.toThrow(NotFoundException);
  });

  it('update un booking con estado DRAFT y valida las fechas finales', async () => {
    const booking = {
      id: 1,
      status: BookingStatus.DRAFT,
      issueDate: '2026-06-18',
      expirationDate: '2026-07-18',
      currency: 'USD',
      fobValue: 700000,
    };

    bookingRepository.findById.mockResolvedValue(booking);
    bookingRepository.save.mockImplementation((value) =>
      Promise.resolve(value),
    );

    const result = await service.update(1, {
      expirationDate: '2026-07-20',
      currency: 'CLP',
      fobValue: 10000,
    });

    expect(bookingPolicy.canUpdate).toHaveBeenCalledWith(booking);
    expect(bookingPolicy.validDates).toHaveBeenCalledWith(
      '2026-06-18',
      '2026-07-20',
    );
    expect(result.currency).toBe('CLP');
    expect(result.fobValue).toBe(10000);
  });

  it('modificar booking status usando la validacion del policy', async () => {
    const booking = {
      id: 1,
      status: BookingStatus.DRAFT,
    };

    bookingRepository.findById.mockResolvedValue(booking);
    bookingRepository.save.mockImplementation((value) =>
      Promise.resolve(value),
    );

    const result = await service.changeStatus(1, {
      status: BookingStatus.CONFIRMED,
    });

    expect(bookingPolicy.canStatusTransition).toHaveBeenCalledWith(
      BookingStatus.DRAFT,
      BookingStatus.CONFIRMED,
    );
    expect(result.status).toBe(BookingStatus.CONFIRMED);
  });

  it('soft delete un booking cuando la policy lo permite', async () => {
    const booking = {
      id: 1,
      status: BookingStatus.DRAFT,
      active: true,
    };

    bookingRepository.findById.mockResolvedValue(booking);
    bookingRepository.save.mockImplementation((value) =>
      Promise.resolve(value),
    );

    await service.softDelete(1);

    expect(bookingPolicy.canDelete).toHaveBeenCalledWith(booking);
    expect(booking.active).toBe(false);
    expect(bookingRepository.save).toHaveBeenCalledWith(booking);
  });
});

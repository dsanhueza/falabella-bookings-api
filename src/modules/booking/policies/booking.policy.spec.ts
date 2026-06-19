import { BadRequestException } from '@nestjs/common';
import { BookingRequestEntity } from '../entities/booking-request.entity';
import { BookingStatus } from '../enums/booking-status.enum';
import { BookingPolicy } from './booking.policy';

describe('BookingPolicy', () => {
  let policy: BookingPolicy;

  beforeEach(() => {
    policy = new BookingPolicy();
  });

  const createBooking = (status: BookingStatus): BookingRequestEntity =>
    ({ status }) as BookingRequestEntity;

  describe('canUpdate', () => {
    it('permite modificar un booking con estado DRAFT', () => {
      expect(() =>
        policy.canUpdate(createBooking(BookingStatus.DRAFT)),
      ).not.toThrow();
    });

    it('generar error al modificar un booking con estado CONFIRMED', () => {
      expect(() =>
        policy.canUpdate(createBooking(BookingStatus.CONFIRMED)),
      ).toThrow(BadRequestException);
    });
  });

  describe('canDelete', () => {
    it('permite eliminar un booking con estado DRAFT', () => {
      expect(() =>
        policy.canDelete(createBooking(BookingStatus.DRAFT)),
      ).not.toThrow();
    });

    it('permite eliminar un booking con estado CENCELLED', () => {
      expect(() =>
        policy.canDelete(createBooking(BookingStatus.CANCELLED)),
      ).not.toThrow();
    });

    it('genera error al eliminar un booking con estado CONFIRMED', () => {
      expect(() =>
        policy.canDelete(createBooking(BookingStatus.CONFIRMED)),
      ).toThrow(BadRequestException);
    });
  });

  describe('canStatusTransition', () => {
    it('permite actualizar desde estado DRAFT a CONFIRMED', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.DRAFT,
          BookingStatus.CONFIRMED,
        ),
      ).not.toThrow();
    });

    it('permite actualizar desde estado DRAFT a CANCELLED', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.DRAFT,
          BookingStatus.CANCELLED,
        ),
      ).not.toThrow();
    });

    it('permite actualizar desde estado CONFIRMED a CANCELLED', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.CONFIRMED,
          BookingStatus.CANCELLED,
        ),
      ).not.toThrow();
    });

    it('genera error al actualizar desde estado CANCELLED a DRAFT', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.CANCELLED,
          BookingStatus.DRAFT,
        ),
      ).toThrow(BadRequestException);
    });

    it('genera error al actualizar desde estado CANCELLED a CONFIRMED', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.CANCELLED,
          BookingStatus.CONFIRMED,
        ),
      ).toThrow(BadRequestException);
    });

    it('genera error al actualizar desde estado CONFIRMED a DRAFT', () => {
      expect(() =>
        policy.canStatusTransition(
          BookingStatus.CONFIRMED,
          BookingStatus.DRAFT,
        ),
      ).toThrow(BadRequestException);
    });
  });

  describe('validDates', () => {
    it('permite issueDate antes de expirationDate', () => {
      expect(() => policy.validDates('2026-06-19', '2026-07-20')).not.toThrow();
    });

    it('permite issueDate igual a expirationDate', () => {
      expect(() => policy.validDates('2026-06-19', '2026-06-19')).not.toThrow();
    });

    it('genera error al ingresar issueDate mayor a expirationDate', () => {
      expect(() => policy.validDates('2026-06-20', '2026-05-10')).toThrow(
        BadRequestException,
      );
    });
  });

  describe('hasItems', () => {
    it('permite un array de items con al menos 1 item', () => {
      expect(() =>
        policy.hasItems([
          {
            sku: 'SKU-001',
            description: 'test item',
            quantity: 1,
            unitPrice: 10000,
          },
        ]),
      ).not.toThrow();
    });

    it('genera error si el array es vacio', () => {
      expect(() => policy.hasItems([])).toThrow(BadRequestException);
    });
  });
});

import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateBookingItemDto } from '../dto/create-booking.dto';
import { BookingRequestEntity } from '../entities/booking-request.entity';
import { BookingStatus } from '../enums/booking-status.enum';

@Injectable()
export class BookingPolicy {
  // Estructura para delimitar la regla de negocio de transiciones de estado
  private readonly allowedTransitions = {
    [BookingStatus.DRAFT]: [BookingStatus.CONFIRMED, BookingStatus.CANCELLED],
    [BookingStatus.CONFIRMED]: [BookingStatus.CANCELLED],
    [BookingStatus.CANCELLED]: [] as BookingStatus[],
  };

  canUpdate(booking: BookingRequestEntity): void {
    if (booking.status !== BookingStatus.DRAFT) {
      throw new BadRequestException(
        'Únicamente un booking request con estado DRAFT puede ser modificado.',
      );
    }
  }

  canDelete(booking: BookingRequestEntity): void {
    const allowedStats = [BookingStatus.DRAFT, BookingStatus.CANCELLED];

    if (!allowedStats.includes(booking.status)) {
      throw new BadRequestException(
        'Únicamente los bookings con estado DRAFT o CANCELLED pueden ser eliminados.',
      );
    }
  }

  canStatusTransition(
    currentStatus: BookingStatus,
    targetStatus: BookingStatus,
  ): void {
    const allowedStats = this.allowedTransitions[currentStatus];

    if (!allowedStats.includes(targetStatus)) {
      throw new BadRequestException(
        `Pasar del estado ${currentStatus} al ${targetStatus} es inválido.`,
      );
    }
  }

  validDates(issueDate: string, expirationDate: string): void {
    if (issueDate >= expirationDate) {
      throw new BadRequestException(
        'la fecha de emisión debe ser menor o igual a la fecha de expiración.',
      );
    }
  }

  hasItems(items: CreateBookingItemDto[]): void {
    if (!items || items.length === 0) {
      throw new BadRequestException(
        'Debe existir al menos un item en el booking request',
      );
    }
  }
}

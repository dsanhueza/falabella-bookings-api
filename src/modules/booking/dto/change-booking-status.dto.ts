import { IsEnum } from 'class-validator';
import { BookingStatus } from '../enums/booking-status.enum';

export class ChangeBookingStatusDto {
  @IsEnum(BookingStatus)
  status!: BookingStatus;
}

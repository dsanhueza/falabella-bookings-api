import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { BookingStatus } from '../enums/booking-status.enum';
import { FreightMode } from '../enums/freight-mode.enum';

export class BookingFiltersDto {
  @IsString()
  @IsNotEmpty()
  taxId!: string;

  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  @IsOptional()
  @IsEnum(FreightMode)
  freightMode?: FreightMode;

  @IsOptional()
  @IsDateString()
  dateFrom?: string;

  @IsOptional()
  @IsDateString()
  dateTo?: string;

  @IsOptional()
  @IsString()
  bookingCode?: string;
}

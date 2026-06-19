import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Length,
  Min,
  ValidateNested,
} from 'class-validator';
import { IncotermCode } from '../enums/incoterm-code.enum';
import { BookingStatus } from '../enums/booking-status.enum';
import { Type } from 'class-transformer';
import { FreightMode } from '../enums/freight-mode.enum';

export class CreateBookingItemDto {
  @IsString()
  @IsNotEmpty()
  sku!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;

  @IsNumber()
  @IsPositive()
  unitPrice!: number;
}

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  bookingCode!: string;

  @IsString()
  @IsNotEmpty()
  taxId!: string;

  @IsDateString()
  issueDate!: string;

  @IsDateString()
  expirationDate!: string;

  @IsString()
  @Length(3, 3)
  currency!: string;

  @IsEnum(IncotermCode)
  incotermCode!: IncotermCode;

  @IsEnum(FreightMode)
  freightMode!: FreightMode;

  @IsString()
  originCountry!: string;

  @IsString()
  destinationCountry!: string;

  @IsNumber()
  @IsPositive()
  fobValue!: number;

  // @IsEnum(BookingStatus)
  // status!: BookingStatus;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateBookingItemDto)
  items!: CreateBookingItemDto[];
}

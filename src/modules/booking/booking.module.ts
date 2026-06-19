import { Module } from '@nestjs/common';
import { BookingService } from './services/booking.service';
import { BookingController } from './controllers/booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingRequestEntity } from './entities/booking-request.entity';
import { BookingItemEntity } from './entities/booking-item.entity';
import { SupplierModule } from '../supplier/supplier.module';
import { BookingPolicy } from './policies/booking.policy';
import { BookingRepository } from './repositories/booking.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookingRequestEntity, BookingItemEntity]),
    SupplierModule,
  ],
  controllers: [BookingController],
  providers: [BookingService, BookingPolicy, BookingRepository],
})
export class BookingModule {}

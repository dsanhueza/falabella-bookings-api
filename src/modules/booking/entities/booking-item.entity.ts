import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { BookingRequestEntity } from './booking-request.entity';

@Entity('booking-item')
export class BookingItemEntity {
  @PrimaryGeneratedColumn()
  id!: string;

  @Column()
  sku!: string;

  @Column()
  description!: string;

  @Column()
  quantity!: number;

  @Column({
    type: 'decimal',
    scale: 2,
  })
  unitPrice!: number;

  @Column({
    type: 'decimal',
    scale: 2,
  })
  totalAmount!: number;

  @ManyToOne(
    () => BookingRequestEntity,
    (booking: BookingRequestEntity) => booking.items,
  )
  @JoinColumn({
    name: 'booking_request_id',
  })
  bookingRequest!: BookingRequestEntity;
}

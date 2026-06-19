import { BookingRequestEntity } from 'src/modules/booking/entities/booking-request.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('supplier')
export class SupplierEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({
    unique: true,
  })
  taxId!: string;

  @Column()
  country!: string;

  @Column()
  address!: string;

  @Column()
  contactEmail!: string;

  @OneToMany(
    () => BookingRequestEntity,
    (booking: BookingRequestEntity) => booking.supplier,
  )
  bookings!: BookingRequestEntity[];
}

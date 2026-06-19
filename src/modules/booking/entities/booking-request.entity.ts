import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { IncotermCode } from '../enums/incoterm-code.enum';
import { BookingStatus } from '../enums/booking-status.enum';
import { SupplierEntity } from 'src/modules/supplier/entities/supplier.entity';
import { BookingItemEntity } from './booking-item.entity';
import { FreightMode } from '../enums/freight-mode.enum';

@Entity('booking-request')
export class BookingRequestEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    unique: true,
  })
  bookingCode!: string;

  @Column({
    type: 'date',
  })
  issueDate!: string;

  @Column({
    type: 'date',
  })
  expirationDate!: string;

  @Column({
    length: 3,
  })
  currency!: string;

  @Column({
    type: 'enum',
    enum: IncotermCode,
  })
  incotermCode!: IncotermCode;

  @Column({
    type: 'enum',
    enum: FreightMode,
  })
  freightMode!: FreightMode;

  @Column()
  originCountry!: string;

  @Column()
  destinationCountry!: string;

  @Column({
    type: 'decimal',
    scale: 2,
  })
  fobValue!: number;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.DRAFT,
  })
  status!: BookingStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({
    default: true,
  })
  active!: boolean;

  @ManyToOne(
    () => SupplierEntity,
    (supplier: SupplierEntity) => supplier.bookings,
  )
  @JoinColumn({
    name: 'supplier_id',
  })
  supplier!: SupplierEntity;

  @OneToMany(
    () => BookingItemEntity,
    (item: BookingItemEntity) => item.bookingRequest,
    { cascade: true },
  )
  items!: BookingItemEntity[];
}

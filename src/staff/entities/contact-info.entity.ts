import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Staff } from './staff.entity';

@Entity({name: 'ContactInfo'})
export class ContactInfo {
  @PrimaryGeneratedColumn('uuid')
  contact_id: string;

  @Column()
  email: string;

  @Column()
  phone_number: string;

  @Column({ nullable: true })
  work_phone_number: string;

  @ManyToOne(() => Staff, (staff) => staff.contact_info)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
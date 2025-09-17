import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'EmergencyContact'})
export class EmergencyContact {
  @PrimaryGeneratedColumn('uuid')
  emergency_contact_id: string;

  @Column()
  name: string;

  @Column()
  relationship: string;

  @Column()
  phone_number: string;

  @Column()
  address: string;

  @ManyToOne(() => Staff, (staff) => staff.emergency_contacts)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
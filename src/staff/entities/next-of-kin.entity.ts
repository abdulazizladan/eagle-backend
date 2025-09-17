import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'NextOfKin'})
export class NextOfKin {
  @PrimaryGeneratedColumn('uuid')
  nok_id: string;

  @Column()
  name: string;

  @Column()
  relationship: string;

  @Column()
  phone_number: string;

  @Column()
  address: string;

  @ManyToOne(() => Staff, (staff) => staff.next_of_kin)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
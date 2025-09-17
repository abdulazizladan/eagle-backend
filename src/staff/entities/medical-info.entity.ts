import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'MedicalInfo'})
export class MedicalInfo {
  @PrimaryGeneratedColumn('uuid')
  medical_id: string;

  @Column({ nullable: true })
  blood_group: string;

  @Column({ nullable: true })
  genotype: string;

  @Column({ nullable: true })
  allergies: string;

  @Column({ nullable: true })
  pre_existing_conditions: string;

  @ManyToOne(() => Staff, (staff) => staff.medical_info)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
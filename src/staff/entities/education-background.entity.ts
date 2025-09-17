import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'EducationBackground'})
export class EducationBackground {
  @PrimaryGeneratedColumn('uuid')
  education_id: string;

  @Column()
  institution_name: string;

  @Column()
  degree: string;

  @Column()
  field_of_study: string;

  @Column()
  graduation_year: number;

  @ManyToOne(() => Staff, (staff) => staff.education_background)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}

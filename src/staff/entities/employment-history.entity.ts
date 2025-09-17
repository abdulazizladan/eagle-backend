import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'EmploymentHistory'})
export class EmploymentHistory {
  @PrimaryGeneratedColumn('uuid')
  employment_history_id: string;

  @Column()
  company_name: string;

  @Column()
  job_title: string;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @Column({ nullable: true })
  reason_for_leaving: string;

  @ManyToOne(() => Staff, (staff) => staff.employment_history)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
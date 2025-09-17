import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Staff } from "./staff.entity";

@Entity({name: 'PaymentHistory'})
export class PaymentHistory {
  @PrimaryGeneratedColumn('uuid')
  payment_id: string;

  @Column({ type: 'date' })
  payment_date: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column()
  payment_type: string;

  @Column()
  period_covered: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  gross_pay: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  net_pay: number;

  @ManyToOne(() => Staff, (staff) => staff.payment_history)
  @JoinColumn({ name: 'staffId' })
  staff: Staff;
}
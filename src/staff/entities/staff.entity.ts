import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ContactInfo } from './contact-info.entity';
import { MedicalInfo } from './medical-info.entity';
import { EmergencyContact } from './emergency-contact.entity';
import { NextOfKin } from './next-of-kin.entity';
import { EmploymentHistory } from './employment-history.entity';
import { EducationBackground } from './education-background.entity';
import { PaymentHistory } from './payment-history.entity';

@Entity({name: 'Staff'})
export class Staff {
  @PrimaryGeneratedColumn('uuid')
  staff_id: string;

  @Column()
  first_name: string;

  @Column()
  last_name: string;

  @Column({ type: 'date' })
  date_of_birth: Date;

  @Column()
  gender: string;

  @Column()
  marital_status: string;

  @Column()
  nationality: string;

  @Column()
  state_of_origin: string;

  @Column()
  address: string;

  @Column({ type: 'date' })
  employment_date: Date;

  @Column()
  job_title: string;

  @Column()
  department: string;

  @Column({ nullable: true })
  staff_photo: string;

  @OneToMany(() => ContactInfo, (contact) => contact.staff)
  contact_info: ContactInfo;

  @OneToMany(() => MedicalInfo, (medical) => medical.staff)
  medical_info: MedicalInfo[];

  @OneToMany(() => EmergencyContact, (emergency) => emergency.staff)
  emergency_contacts: EmergencyContact[];

  @OneToMany(() => NextOfKin, (nextOfKin) => nextOfKin.staff)
  next_of_kin: NextOfKin[];

  @OneToMany(() => EmploymentHistory, (history) => history.staff)
  employment_history: EmploymentHistory[];

  @OneToMany(() => EducationBackground, (education) => education.staff)
  education_background: EducationBackground[];

  @OneToMany(() => PaymentHistory, (payment) => payment.staff)
  payment_history: PaymentHistory[];
}
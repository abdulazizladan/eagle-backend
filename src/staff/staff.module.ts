import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Staff } from './entities/staff.entity';
import { ContactInfo } from './entities/contact-info.entity';
import { EducationBackground } from './entities/education-background.entity';
import { EmergencyContact } from './entities/emergency-contact.entity';
import { EmploymentHistory } from './entities/employment-history.entity';
import { MedicalInfo } from './entities/medical-info.entity';
import { NextOfKin } from './entities/next-of-kin.entity';
import { PaymentHistory } from './entities/payment-history.entity';
import { StaffService } from './staff.service';
import { StaffController } from './staff.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Staff,
            ContactInfo,
            EducationBackground,
            EmergencyContact,
            EmploymentHistory,
            MedicalInfo,
            NextOfKin,
            PaymentHistory
        ])
    ],
    providers: [StaffService],
    controllers: [StaffController]
})
export class StaffModule {}

import { PartialType } from '@nestjs/mapped-types';
import {
  CreateContactInfoDto,
  CreateEducationBackgroundDto,
  CreateEmergencyContactDto,
  CreateEmploymentHistoryDto,
  CreateMedicalInfoDto,
  CreateNextOfKinDto,
  CreatePaymentHistoryDto,
  CreateStaffDto
} from './create-staff.dto';

export class UpdateStaffDto extends PartialType(CreateStaffDto) {}

// DTOs for updating child entities
export class UpdateContactInfoDto extends PartialType(CreateContactInfoDto) {}

export class UpdateEducationBackgroundDto extends PartialType(
  CreateEducationBackgroundDto,
) {}

export class UpdateEmergencyContactDto extends PartialType(
  CreateEmergencyContactDto,
) {}

export class UpdateEmploymentHistoryDto extends PartialType(
  CreateEmploymentHistoryDto,
) {}

export class UpdateMedicalInfoDto extends PartialType(CreateMedicalInfoDto) {}

export class UpdateNextOfKinDto extends PartialType(CreateNextOfKinDto) {}

export class UpdatePaymentHistoryDto extends PartialType(
  CreatePaymentHistoryDto,
) {}
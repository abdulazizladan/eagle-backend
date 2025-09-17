import {
    IsString,
    IsNotEmpty,
    IsDateString,
    IsEnum,
    IsArray,
    ValidateNested,
    IsOptional,
    IsUrl,
    IsNumber,
  } from 'class-validator';
  import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
  
  // DTOs for nested entities
  export class CreateContactInfoDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    email: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    phone_number: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsString()
    work_phone_number?: string;
  }
  
  export class CreateMedicalInfoDto {

    @ApiProperty({})
    @IsOptional()
    @IsString()
    blood_group?: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsString()
    genotype?: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsString()
    allergies?: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsString()
    pre_existing_conditions?: string;
  }
  
  export class CreateEmergencyContactDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    relationship: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    phone_number: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    address: string;
  }
  
  export class CreateNextOfKinDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    relationship: string;
  

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    phone_number: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    address: string;
  }
  
  export class CreateEmploymentHistoryDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    company_name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    job_title: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsDateString()
    start_date: Date;
  
    @ApiProperty({})
    @IsOptional()
    @IsDateString()
    end_date?: Date;
  
    @ApiProperty({})
    @IsOptional()
    @IsString()
    reason_for_leaving?: string;
  }
  
  export class CreateEducationBackgroundDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    institution_name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    degree: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    field_of_study: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsNumber()
    graduation_year: number;
  }
  
  export class CreatePaymentHistoryDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsDateString()
    payment_date: Date;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsNumber()
    amount: number;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    payment_type: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    period_covered: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsNumber()
    gross_pay?: number;
  
    @ApiProperty({})
    @IsOptional()
    @IsNumber()
    net_pay?: number;
  }
  
  export enum Gender {
    MALE = 'Male',
    FEMALE = 'Female',
    OTHER = 'Other',
  }
  
  export class CreateStaffDto {

    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    first_name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    last_name: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsDateString()
    date_of_birth: Date;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsEnum(Gender)
    gender: Gender;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    marital_status: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    nationality: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    state_of_origin: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    address: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsDateString()
    employment_date: Date;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    job_title: string;
  
    @ApiProperty({})
    @IsNotEmpty()
    @IsString()
    department: string;
  
    @ApiProperty({})
    @IsOptional()
    @IsUrl()
    staff_photo?: string;
  
    // Nested DTOs with validation
    @ApiProperty({type: CreateContactInfoDto})
    @ValidateNested()
    @Type(() => CreateContactInfoDto)
    contact_info: CreateContactInfoDto;
  
    @ApiProperty({})
    @ValidateNested({each: true})
    @Type(() => CreateMedicalInfoDto)
    medical_info: CreateMedicalInfoDto;
  
    @ApiProperty({type: CreateEmergencyContactDto, isArray: true})
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateEmergencyContactDto)
    emergency_contacts: CreateEmergencyContactDto[];
  
    @ApiProperty({})
    @ValidateNested({each: true})
    @IsArray()
    @Type(() => CreateNextOfKinDto)
    next_of_kin: CreateNextOfKinDto;
  
    @ApiProperty({type: CreateEmploymentHistoryDto, isArray: true})
    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreateEmploymentHistoryDto)
    employment_history?: CreateEmploymentHistoryDto[];
  
    @ApiProperty({type: CreateEducationBackgroundDto, isArray: true})
    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreateEducationBackgroundDto)
    education_background?: CreateEducationBackgroundDto[];
  
    @ApiProperty({type: CreatePaymentHistoryDto, isArray: true})
    @IsArray()
    @IsOptional()
    @ValidateNested({ each: true })
    @Type(() => CreatePaymentHistoryDto)
    payment_history?: CreatePaymentHistoryDto[];
  }
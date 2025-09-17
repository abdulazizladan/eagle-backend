import { Injectable, NotFoundException, ConflictException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Staff } from './entities/staff.entity';
import { CreateContactInfoDto, CreateEducationBackgroundDto, CreateEmergencyContactDto, CreateEmploymentHistoryDto, CreateMedicalInfoDto, CreateNextOfKinDto, CreatePaymentHistoryDto, CreateStaffDto } from './dto/create-staff.dto';
import { UpdateContactInfoDto, UpdateEducationBackgroundDto, UpdateEmergencyContactDto, UpdateEmploymentHistoryDto, UpdateMedicalInfoDto, UpdateNextOfKinDto, UpdatePaymentHistoryDto, UpdateStaffDto } from './dto/update-staff.dto';
import { ContactInfo } from './entities/contact-info.entity';
import { plainToClass } from 'class-transformer';
import { PaymentHistory } from './entities/payment-history.entity';
import { EducationBackground } from './entities/education-background.entity';
import { EmergencyContact } from './entities/emergency-contact.entity';
import { EmploymentHistory } from './entities/employment-history.entity';
import { MedicalInfo } from './entities/medical-info.entity';
import { NextOfKin } from './entities/next-of-kin.entity';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
    @InjectRepository(ContactInfo) // Inject the ContactInfo repository
    private contactInfoRepository: Repository<ContactInfo>,
    @InjectRepository(EducationBackground)
    private educationBackgroundRepository: Repository<EducationBackground>,
    @InjectRepository(EmergencyContact)
    private emergencyContactRepository: Repository<EmergencyContact>,
    @InjectRepository(EmploymentHistory)
    private employmentHistoryRepository: Repository<EmploymentHistory>,
    @InjectRepository(MedicalInfo)
    private medicalInfoRepository: Repository<MedicalInfo>,
    @InjectRepository(NextOfKin)
    private nextOfKinRepository: Repository<NextOfKin>,
    @InjectRepository(PaymentHistory)
    private paymentHistoryRepository: Repository<PaymentHistory>
  ) {}


  async createStaff(createStaffDto: CreateStaffDto): Promise<Staff> {
    try {
      // Check if the primary contact email already exists to prevent duplicates.
      const primaryContactEmail = createStaffDto.contact_info[0]?.email;
      if (!primaryContactEmail) {
        throw new ConflictException('Primary contact email is required.');
      }
  
      const existingContact = await this.contactInfoRepository.findOne({
        where: { email: primaryContactEmail },
      });
  
      if (existingContact) {
        throw new ConflictException(`Staff with email "${primaryContactEmail}" already exists.`);
      }
  
      // Transform the DTO data into the database entity structure.
      // This step is crucial for handling nested one-to-many relationships.
      const { medical_info, ...rest } = createStaffDto;
      const newStaff = this.staffRepository.create({
        ...rest,
        contact_info: createStaffDto.contact_info,
          //Array.isArray(createStaffDto.contact_info)
          //? createStaffDto.contact_info.map(info => plainToClass(ContactInfo, info))
          //: [],
          
        // medical_info will be handled separately if needed, as Staff expects an array for medical_info
        medical_info: createStaffDto.medical_info
          ? [createStaffDto.medical_info]
          : [],
        emergency_contacts: Array.isArray(createStaffDto.emergency_contacts)
          ? createStaffDto.emergency_contacts.map(info => plainToClass(ContactInfo, info))
          : [],
        next_of_kin: Array.isArray(createStaffDto.next_of_kin)
          ? createStaffDto.next_of_kin.map(info => plainToClass(ContactInfo, info))
          : [],
        // Handle optional arrays with optional chaining to prevent errors.
        employment_history: Array.isArray(createStaffDto.employment_history)
          ? createStaffDto.employment_history.map(info => plainToClass(PaymentHistory, info))
          : [],
        education_background: createStaffDto.education_background?.map(info => plainToClass(EducationBackground, info)),
        payment_history: createStaffDto.payment_history?.map(info => plainToClass(PaymentHistory, info)),
      });
  
      // Save the new staff member and all associated records in a single transaction.
      return await this.staffRepository.save(newStaff);
  
    } catch (error) {
      // Re-throw specific, known exceptions for proper HTTP status codes.
      if (error instanceof ConflictException) {
        throw error;
      }
      // Catch any other unexpected errors and provide a generic server error message.
      console.error('An unexpected error occurred while creating staff:', error);
      throw new InternalServerErrorException('An unexpected error occurred while creating staff.');
    }
  }

  async findAllStaff(): Promise<Staff[]> {
    try {
      return await this.staffRepository.find({ relations: ['contact_info', 'medical_info', 'emergency_contacts', 'next_of_kin', 'employment_history', 'education_background', 'payment_history'] });
    } catch (error) {
      throw new InternalServerErrorException('Failed to retrieve staff members.');
    }
  }


  async findStaffById(id: string): Promise<Staff> {
    try {
      const staff = await this.staffRepository.findOne({
        where: { staff_id: id },
        relations: [
            'contact_info', 
            'medical_info', 
            'emergency_contacts', 
            'next_of_kin', 
            'employment_history', 
            'education_background', 
            'payment_history'
        ],
      });

      if (!staff) {
        throw new NotFoundException(`Staff with ID "${id}" not found.`);
      }

      return staff;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to retrieve staff member.');
    }
  }


  async updateStaff(id: string, updateStaffDto: UpdateStaffDto): Promise<Staff> {
    try {
      const staff = await this.findStaffById(id); // Re-use find method for existence check

      // Manually merge fields from updateStaffDto into staff, handling nested objects as needed
      Object.keys(updateStaffDto).forEach((key) => {
        // If the property is an object (e.g., contact_info), merge its properties
        if (
          typeof updateStaffDto[key] === 'object' &&
          updateStaffDto[key] !== null &&
          !Array.isArray(updateStaffDto[key])
        ) {
          staff[key] = { ...staff[key], ...updateStaffDto[key] };
        } else {
          staff[key] = updateStaffDto[key];
        }
      });

      return await this.staffRepository.save(staff);
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to update staff member.');
    }
  }


  async deleteStaff(id: string): Promise<void> {
    try {
      const result = await this.staffRepository.delete(id);

      if (result.affected === 0) {
        throw new NotFoundException(`Staff with ID "${id}" not found.`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to delete staff member.');
    }
  }

  /**
   * 
   */
  async addContactInfo(staffId: string, createContactInfoDto: CreateContactInfoDto): Promise<ContactInfo> {
    try {
      const staff = await this.findStaffById(staffId);
      const newContact = this.contactInfoRepository.create({ ...createContactInfoDto, staff });
      return await this.contactInfoRepository.save(newContact);
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to add contact information.');
    }
  }

  async updateContactInfo(id: string, updateContactInfoDto: UpdateContactInfoDto): Promise<ContactInfo> {
    try {
      const contact = await this.contactInfoRepository.findOne({ where: { contact_id: id } });
      if (!contact) {
        throw new NotFoundException(`Contact info with ID "${id}" not found.`);
      }
      const updatedContact = this.contactInfoRepository.merge(contact, updateContactInfoDto);
      return await this.contactInfoRepository.save(updatedContact);
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to update contact information.');
    }
  }

  async deleteContactInfo(id: string): Promise<void> {
    try {
      const result = await this.contactInfoRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`Contact info with ID "${id}" not found.`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to delete contact information.');
    }
  }

  async addEducationBackground(staffId: string, createEducationBackgroundDto: CreateEducationBackgroundDto): Promise<EducationBackground> {
    try {
      const staff = await this.findStaffById(staffId);
      const newEducation = this.educationBackgroundRepository.create({ ...createEducationBackgroundDto, staff });
      return await this.educationBackgroundRepository.save(newEducation);
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to add education record.');
    }
  }
  
  async updateEducationBackground(id: string, updateEducationBackgroundDto: UpdateEducationBackgroundDto): Promise<EducationBackground> {
    try {
      const education = await this.educationBackgroundRepository.findOne({ where: { education_id: id } });
      if (!education) {
        throw new NotFoundException(`Education record with ID "${id}" not found.`);
      }
      const updatedEducation = this.educationBackgroundRepository.merge(education, updateEducationBackgroundDto);
      return await this.educationBackgroundRepository.save(updatedEducation);
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to update education record.');
    }
  }
  
  async deleteEducationBackground(id: string): Promise<void> {
    try {
      const result = await this.educationBackgroundRepository.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`Education record with ID "${id}" not found.`);
      }
    } catch (error) {
      if (error instanceof NotFoundException) { throw error; }
      throw new InternalServerErrorException('Failed to delete education record.');
    }
  }

  async addEmergencyContact(staffId: string, createEmergencyContactDto: CreateEmergencyContactDto): Promise<EmergencyContact> {
  try {
    const staff = await this.findStaffById(staffId);
    const newContact = this.emergencyContactRepository.create({ ...createEmergencyContactDto, staff });
    return await this.emergencyContactRepository.save(newContact);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to add emergency contact.');
  }
}

async updateEmergencyContact(id: string, updateEmergencyContactDto: UpdateEmergencyContactDto): Promise<EmergencyContact> {
  try {
    const contact = await this.emergencyContactRepository.findOne({ where: { emergency_contact_id: id } });
    if (!contact) {
      throw new NotFoundException(`Emergency contact with ID "${id}" not found.`);
    }
    const updatedContact = this.emergencyContactRepository.merge(contact, updateEmergencyContactDto);
    return await this.emergencyContactRepository.save(updatedContact);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to update emergency contact.');
  }
}

async deleteEmergencyContact(id: string): Promise<void> {
  try {
    const result = await this.emergencyContactRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Emergency contact with ID "${id}" not found.`);
    }
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to delete emergency contact.');
  }
}

async addEmploymentHistory(staffId: string, createEmploymentHistoryDto: CreateEmploymentHistoryDto): Promise<EmploymentHistory> {
  try {
    const staff = await this.findStaffById(staffId);
    const newHistory = this.employmentHistoryRepository.create({ ...createEmploymentHistoryDto, staff });
    return await this.employmentHistoryRepository.save(newHistory);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to add employment history.');
  }
}

async updateEmploymentHistory(id: string, updateEmploymentHistoryDto: UpdateEmploymentHistoryDto): Promise<EmploymentHistory> {
  try {
    const history = await this.employmentHistoryRepository.findOne({ where: { employment_history_id: id } });
    if (!history) {
      throw new NotFoundException(`Employment history with ID "${id}" not found.`);
    }
    const updatedHistory = this.employmentHistoryRepository.merge(history, updateEmploymentHistoryDto);
    return await this.employmentHistoryRepository.save(updatedHistory);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to update employment history.');
  }
}

async deleteEmploymentHistory(id: string): Promise<void> {
  try {
    const result = await this.employmentHistoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Employment history with ID "${id}" not found.`);
    }
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to delete employment history.');
  }
}

async addMedicalInfo(staffId: string, createMedicalInfoDto: CreateMedicalInfoDto): Promise<MedicalInfo> {
  try {
    const staff = await this.findStaffById(staffId);
    const newMedicalInfo = this.medicalInfoRepository.create({ ...createMedicalInfoDto, staff });
    return await this.medicalInfoRepository.save(newMedicalInfo);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to add medical information.');
  }
}

async updateMedicalInfo(id: string, updateMedicalInfoDto: UpdateMedicalInfoDto): Promise<MedicalInfo> {
  try {
    const medical = await this.medicalInfoRepository.findOne({ where: { medical_id: id } });
    if (!medical) {
      throw new NotFoundException(`Medical info with ID "${id}" not found.`);
    }
    const updatedMedical = this.medicalInfoRepository.merge(medical, updateMedicalInfoDto);
    return await this.medicalInfoRepository.save(updatedMedical);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to update medical information.');
  }
}

async deleteMedicalInfo(id: string): Promise<void> {
  try {
    const result = await this.medicalInfoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Medical info with ID "${id}" not found.`);
    }
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to delete medical information.');
  }
}

async addNextOfKin(staffId: string, createNextOfKinDto: CreateNextOfKinDto): Promise<NextOfKin> {
  try {
    const staff = await this.findStaffById(staffId);
    const newKin = this.nextOfKinRepository.create({ ...createNextOfKinDto, staff });
    return await this.nextOfKinRepository.save(newKin);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to add next of kin record.');
  }
}

async updateNextOfKin(id: string, updateNextOfKinDto: UpdateNextOfKinDto): Promise<NextOfKin> {
  try {
    const kin = await this.nextOfKinRepository.findOne({ where: { nok_id: id } });
    if (!kin) {
      throw new NotFoundException(`Next of kin record with ID "${id}" not found.`);
    }
    const updatedKin = this.nextOfKinRepository.merge(kin, updateNextOfKinDto);
    return await this.nextOfKinRepository.save(updatedKin);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to update next of kin record.');
  }
}

async deleteNextOfKin(id: string): Promise<void> {
  try {
    const result = await this.nextOfKinRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Next of kin record with ID "${id}" not found.`);
    }
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to delete next of kin record.');
  }
}

async addPaymentHistory(staffId: string, createPaymentHistoryDto: CreatePaymentHistoryDto): Promise<PaymentHistory> {
  try {
    const staff = await this.findStaffById(staffId);
    const newPayment = this.paymentHistoryRepository.create({ ...createPaymentHistoryDto, staff });
    return await this.paymentHistoryRepository.save(newPayment);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to add payment history record.');
  }
}

async updatePaymentHistory(id: string, updatePaymentHistoryDto: UpdatePaymentHistoryDto): Promise<PaymentHistory> {
  try {
    const payment = await this.paymentHistoryRepository.findOne({ where: { payment_id: id } });
    if (!payment) {
      throw new NotFoundException(`Payment history record with ID "${id}" not found.`);
    }
    const updatedPayment = this.paymentHistoryRepository.merge(payment, updatePaymentHistoryDto);
    return await this.paymentHistoryRepository.save(updatedPayment);
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to update payment history record.');
  }
}

async deletePaymentHistory(id: string): Promise<void> {
  try {
    const result = await this.paymentHistoryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Payment history record with ID "${id}" not found.`);
    }
  } catch (error) {
    if (error instanceof NotFoundException) { throw error; }
    throw new InternalServerErrorException('Failed to delete payment history record.');
  }
}
}
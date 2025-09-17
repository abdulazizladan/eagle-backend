import {
    Controller,
    Post,
    Get,
    Put,
    Delete,
    Param,
    Body,
    HttpCode,
    HttpStatus,
  } from '@nestjs/common';
  import { StaffService } from './staff.service';
  import { 
    CreateContactInfoDto,
    CreateEducationBackgroundDto,
    CreateEmergencyContactDto,
    CreateEmploymentHistoryDto,
    CreateMedicalInfoDto,
    CreateNextOfKinDto,
    CreatePaymentHistoryDto,
    CreateStaffDto,
   } from './dto/create-staff.dto';
  import {
    UpdateContactInfoDto,
    UpdateEducationBackgroundDto,
    UpdateEmergencyContactDto,
    UpdateEmploymentHistoryDto,
    UpdateMedicalInfoDto,
    UpdateNextOfKinDto,
    UpdatePaymentHistoryDto,
    UpdateStaffDto } from './dto/update-staff.dto';
  import { Staff } from './entities/staff.entity';
  import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBody,
    ApiParam,
  } from '@nestjs/swagger';
import { ContactInfo } from './entities/contact-info.entity';
import { EducationBackground } from './entities/education-background.entity';
import { EmergencyContact } from './entities/emergency-contact.entity';
import { EmploymentHistory } from './entities/employment-history.entity';
import { MedicalInfo } from './entities/medical-info.entity';
import { NextOfKin } from './entities/next-of-kin.entity';
import { PaymentHistory } from './entities/payment-history.entity';
  
  @ApiTags('Staff') // Groups all endpoints under the 'Staff' tag in Swagger UI
  @Controller('staff')
  export class StaffController {
    constructor(private readonly staffService: StaffService) {}
  
    
    @Post()
    @ApiOperation({ summary: 'Create a new staff member' })
    @ApiResponse({
      status: HttpStatus.CREATED,
      description: 'The staff member has been successfully created.',
      type: Staff,
    })
    @ApiResponse({ status: HttpStatus.CONFLICT, description: 'Staff with this email already exists.' })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Internal server error.' })
    @ApiBody({ type: CreateStaffDto, description: 'The staff member data to create.' })
    async createStaff(@Body() createStaffDto: CreateStaffDto): Promise<Staff> {
      return this.staffService.createStaff(createStaffDto);
    }
    
    @Get()
    @ApiOperation({ summary: 'Retrieve all staff members' })
    @ApiResponse({
      status: HttpStatus.OK,
      description: 'A list of all staff members.',
      type: [Staff],
    })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Internal server error.' })
    async findAllStaff(): Promise<Staff[]> {
      return this.staffService.findAllStaff();
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Retrieve a staff member by ID' })
    @ApiParam({
      name: 'id',
      description: 'The unique identifier of the staff member.',
      type: 'string',
    })
    @ApiResponse({
      status: HttpStatus.OK,
      description: 'The staff member details.',
      type: Staff,
    })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Internal server error.' })
    async findStaffById(@Param('id') id: string): Promise<Staff> {
      return this.staffService.findStaffById(id);
    }
  
    @Put(':id')
    @ApiOperation({ summary: 'Update an existing staff member' })
    @ApiParam({
      name: 'id',
      description: 'The unique identifier of the staff member to update.',
      type: 'string',
    })
    @ApiBody({ type: UpdateStaffDto, description: 'The updated staff member data.' })
    @ApiResponse({
      status: HttpStatus.OK,
      description: 'The staff member has been successfully updated.',
      type: Staff,
    })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Internal server error.' })
    async updateStaff(
      @Param('id') id: string,
      @Body() updateStaffDto: UpdateStaffDto,
    ): Promise<Staff> {
      return this.staffService.updateStaff(id, updateStaffDto);
    }
  
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT) // Set HTTP status code to 204 No Content
    @ApiOperation({ summary: 'Delete a staff member by ID' })
    @ApiParam({
      name: 'id',
      description: 'The unique identifier of the staff member to delete.',
      type: 'string',
    })
    @ApiResponse({
      status: HttpStatus.NO_CONTENT,
      description: 'The staff member has been successfully deleted.',
    })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Internal server error.' })
    async deleteStaff(@Param('id') id: string): Promise<void> {
      return this.staffService.deleteStaff(id);
    }

    @Post(':staffId/contact-info')
    @ApiOperation({ summary: 'Add contact information to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateContactInfoDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: ContactInfo })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addContactInfo(@Param('staffId') staffId: string, @Body() createContactInfoDto: CreateContactInfoDto): Promise<ContactInfo> {
      return this.staffService.addContactInfo(staffId, createContactInfoDto);
    }
    
    @Put(':staffId/contact-info/:contactId')
    @ApiOperation({ summary: 'Update a specific contact information record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'contactId', description: 'The ID of the contact info record.' })
    @ApiBody({ type: UpdateContactInfoDto })
    @ApiResponse({ status: HttpStatus.OK, type: ContactInfo })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Contact info record not found.' })
    async updateContactInfo(@Param('contactId') contactId: string, @Body() updateContactInfoDto: UpdateContactInfoDto): Promise<ContactInfo> {
      return this.staffService.updateContactInfo(contactId, updateContactInfoDto);
    }
    
    @Delete(':staffId/contact-info/:contactId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a contact information record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'contactId', description: 'The ID of the contact info record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Contact info record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Contact info record not found.' })
    async deleteContactInfo(@Param('contactId') contactId: string): Promise<void> {
      return this.staffService.deleteContactInfo(contactId);
    }

    @Post(':staffId/education')
    @ApiOperation({ summary: 'Add an education record to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateEducationBackgroundDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: EducationBackground })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addEducationBackground(@Param('staffId') staffId: string, @Body() createEducationBackgroundDto: CreateEducationBackgroundDto): Promise<EducationBackground> {
      return this.staffService.addEducationBackground(staffId, createEducationBackgroundDto);
    }

    @Put(':staffId/education/:educationId')
    @ApiOperation({ summary: 'Update a specific education record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'educationId', description: 'The ID of the education record.' })
    @ApiBody({ type: UpdateEducationBackgroundDto })
    @ApiResponse({ status: HttpStatus.OK, type: EducationBackground })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Education record not found.' })
    async updateEducationBackground(@Param('educationId') educationId: string, @Body() updateEducationBackgroundDto: UpdateEducationBackgroundDto): Promise<EducationBackground> {
      return this.staffService.updateEducationBackground(educationId, updateEducationBackgroundDto);
    }

    @Delete(':staffId/education/:educationId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete an education record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'educationId', description: 'The ID of the education record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Education record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Education record not found.' })
    async deleteEducationBackground(@Param('educationId') educationId: string): Promise<void> {
      return this.staffService.deleteEducationBackground(educationId);
    }

    @Post(':staffId/emergency-contact')
    @ApiOperation({ summary: 'Add an emergency contact to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateEmergencyContactDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: EmergencyContact })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addEmergencyContact(@Param('staffId') staffId: string, @Body() createEmergencyContactDto: CreateEmergencyContactDto): Promise<EmergencyContact> {
      return this.staffService.addEmergencyContact(staffId, createEmergencyContactDto);
    }

    @Put(':staffId/emergency-contact/:contactId')
    @ApiOperation({ summary: 'Update a specific emergency contact record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'contactId', description: 'The ID of the emergency contact record.' })
    @ApiBody({ type: UpdateEmergencyContactDto })
    @ApiResponse({ status: HttpStatus.OK, type: EmergencyContact })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Emergency contact record not found.' })
    async updateEmergencyContact(@Param('contactId') contactId: string, @Body() updateEmergencyContactDto: UpdateEmergencyContactDto): Promise<EmergencyContact> {
      return this.staffService.updateEmergencyContact(contactId, updateEmergencyContactDto);
    }

    @Delete(':staffId/emergency-contact/:contactId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete an emergency contact record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'contactId', description: 'The ID of the emergency contact record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Emergency contact record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Emergency contact record not found.' })
    async deleteEmergencyContact(@Param('contactId') contactId: string): Promise<void> {
      return this.staffService.deleteEmergencyContact(contactId);
    }

    @Post(':staffId/employment-history')
    @ApiOperation({ summary: 'Add an employment history record to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateEmploymentHistoryDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: EmploymentHistory })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addEmploymentHistory(@Param('staffId') staffId: string, @Body() createEmploymentHistoryDto: CreateEmploymentHistoryDto): Promise<EmploymentHistory> {
      return this.staffService.addEmploymentHistory(staffId, createEmploymentHistoryDto);
    }

    @Put(':staffId/employment-history/:historyId')
    @ApiOperation({ summary: 'Update a specific employment history record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'historyId', description: 'The ID of the employment history record.' })
    @ApiBody({ type: UpdateEmploymentHistoryDto })
    @ApiResponse({ status: HttpStatus.OK, type: EmploymentHistory })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Employment history record not found.' })
    async updateEmploymentHistory(@Param('historyId') historyId: string, @Body() updateEmploymentHistoryDto: UpdateEmploymentHistoryDto): Promise<EmploymentHistory> {
      return this.staffService.updateEmploymentHistory(historyId, updateEmploymentHistoryDto);
    }

    @Delete(':staffId/employment-history/:historyId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete an employment history record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'historyId', description: 'The ID of the employment history record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Employment history record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Employment history record not found.' })
    async deleteEmploymentHistory(@Param('historyId') historyId: string): Promise<void> {
      return this.staffService.deleteEmploymentHistory(historyId);
    }

    @Post(':staffId/medical-info')
    @ApiOperation({ summary: 'Add medical information to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateMedicalInfoDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: MedicalInfo })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addMedicalInfo(@Param('staffId') staffId: string, @Body() createMedicalInfoDto: CreateMedicalInfoDto): Promise<MedicalInfo> {
      return this.staffService.addMedicalInfo(staffId, createMedicalInfoDto);
    }

    @Put(':staffId/medical-info/:medicalId')
    @ApiOperation({ summary: 'Update a specific medical information record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'medicalId', description: 'The ID of the medical info record.' })
    @ApiBody({ type: UpdateMedicalInfoDto })
    @ApiResponse({ status: HttpStatus.OK, type: MedicalInfo })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Medical info record not found.' })
    async updateMedicalInfo(@Param('medicalId') medicalId: string, @Body() updateMedicalInfoDto: UpdateMedicalInfoDto): Promise<MedicalInfo> {
      return this.staffService.updateMedicalInfo(medicalId, updateMedicalInfoDto);
    }

    @Delete(':staffId/medical-info/:medicalId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a medical information record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'medicalId', description: 'The ID of the medical info record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Medical info record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Medical info record not found.' })
    async deleteMedicalInfo(@Param('medicalId') medicalId: string): Promise<void> {
      return this.staffService.deleteMedicalInfo(medicalId);
    }

    @Post(':staffId/next-of-kin')
    @ApiOperation({ summary: 'Add a next of kin record to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreateNextOfKinDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: NextOfKin })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addNextOfKin(@Param('staffId') staffId: string, @Body() createNextOfKinDto: CreateNextOfKinDto): Promise<NextOfKin> {
      return this.staffService.addNextOfKin(staffId, createNextOfKinDto);
    }

    @Put(':staffId/next-of-kin/:nokId')
    @ApiOperation({ summary: 'Update a specific next of kin record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'nokId', description: 'The ID of the next of kin record.' })
    @ApiBody({ type: UpdateNextOfKinDto })
    @ApiResponse({ status: HttpStatus.OK, type: NextOfKin })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Next of kin record not found.' })
    async updateNextOfKin(@Param('nokId') nokId: string, @Body() updateNextOfKinDto: UpdateNextOfKinDto): Promise<NextOfKin> {
      return this.staffService.updateNextOfKin(nokId, updateNextOfKinDto);
    }

    @Delete(':staffId/next-of-kin/:nokId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a next of kin record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'nokId', description: 'The ID of the next of kin record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Next of kin record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Next of kin record not found.' })
    async deleteNextOfKin(@Param('nokId') nokId: string): Promise<void> {
      return this.staffService.deleteNextOfKin(nokId);
    }

    @Post(':staffId/payment-history')
    @ApiOperation({ summary: 'Add a payment history record to a staff member' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiBody({ type: CreatePaymentHistoryDto })
    @ApiResponse({ status: HttpStatus.CREATED, type: PaymentHistory })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Staff member not found.' })
    async addPaymentHistory(@Param('staffId') staffId: string, @Body() createPaymentHistoryDto: CreatePaymentHistoryDto): Promise<PaymentHistory> {
      return this.staffService.addPaymentHistory(staffId, createPaymentHistoryDto);
    }

    @Put(':staffId/payment-history/:paymentId')
    @ApiOperation({ summary: 'Update a specific payment history record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'paymentId', description: 'The ID of the payment history record.' })
    @ApiBody({ type: UpdatePaymentHistoryDto })
    @ApiResponse({ status: HttpStatus.OK, type: PaymentHistory })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Payment history record not found.' })
    async updatePaymentHistory(@Param('paymentId') paymentId: string, @Body() updatePaymentHistoryDto: UpdatePaymentHistoryDto): Promise<PaymentHistory> {
      return this.staffService.updatePaymentHistory(paymentId, updatePaymentHistoryDto);
    }

    @Delete(':staffId/payment-history/:paymentId')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a payment history record' })
    @ApiParam({ name: 'staffId', description: 'The ID of the staff member.' })
    @ApiParam({ name: 'paymentId', description: 'The ID of the payment history record.' })
    @ApiResponse({ status: HttpStatus.NO_CONTENT, description: 'Payment history record deleted.' })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Payment history record not found.' })
    async deletePaymentHistory(@Param('paymentId') paymentId: string): Promise<void> {
      return this.staffService.deletePaymentHistory(paymentId);
    }
  }
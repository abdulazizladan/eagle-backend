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
  import { CreateStaffDto } from './dto/create-staff.dto';
  import { UpdateStaffDto } from './dto/update-staff.dto';
  import { Staff } from './entities/staff.entity';
  import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBody,
    ApiParam,
  } from '@nestjs/swagger';
  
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
  }
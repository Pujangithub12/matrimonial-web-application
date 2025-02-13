
import { DietPreference, EducationLevel, EmploymentStatus, MaritalStatus, MotherTongue, ResidentialStatus } from '@prisma/client';
import { CreateDemographicDetailsDto } from './create-demographic-detail.dto';
import { IsEnum, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class UpdateDemographicDetailsDto {
  @IsInt()
    @IsNotEmpty()
    userId?: number;
  
    @IsEnum(MaritalStatus)
    @IsNotEmpty()
    maritalStatus?: MaritalStatus;
  
    @IsEnum(ResidentialStatus)
    @IsNotEmpty()
    residentialStatus?: ResidentialStatus;
  
    @IsInt()
    @IsNotEmpty()
    districtId?: number;
  
    @IsInt()
    @IsNotEmpty()
    provinceId?: number;
  
    @IsEnum(EducationLevel)
    @IsNotEmpty()
    educationLevel?: EducationLevel;
  
    @IsEnum(EmploymentStatus)
    @IsNotEmpty()
    employmentStatus?: EmploymentStatus;
  
    @IsEnum(DietPreference)
    @IsNotEmpty()
    dietPreference?: DietPreference;
  
    @IsNotEmpty()
    @IsString()
    height?: string;
  
    @IsString()
    @IsNotEmpty()
    incomeRange?: string;
  
    @IsEnum(MotherTongue)
    @IsNotEmpty()
    motherTongue?: MotherTongue;
}

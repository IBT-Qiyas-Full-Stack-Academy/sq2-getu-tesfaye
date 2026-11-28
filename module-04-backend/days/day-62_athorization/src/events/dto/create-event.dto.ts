
import {
  IsString,
  IsBoolean,
  IsDateString,
} from "class-validator";

export class CreateEventDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  location: string;

  @IsDateString()
  eventDate: string;

  @IsString()
  category: string;

  @IsBoolean()
  isPublished: boolean;
}
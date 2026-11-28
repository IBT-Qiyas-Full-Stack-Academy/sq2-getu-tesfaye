
import {
  IsString,
  IsDateString,
} from "class-validator";

export class CreateSessionDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}
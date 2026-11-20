
import {
  IsString,
  IsNotEmpty,
  IsDateString,
  MaxLength,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateEventDto {
  @ApiProperty({
    example: 'Technology Conference',
    description: 'The title of the event',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({
    example: '2026-12-15T09:00:00Z',
    description: 'The event start date and time',
  })
  @IsDateString()
  startsAt: string;

  @ApiProperty({
    example: '2026-12-15T17:00:00Z',
    description: 'The event end date and time',
  })
  @IsDateString()
  endsAt: string;

  @ApiProperty({
    example: 'Main Conference Hall',
    description: 'Location of the event',
  })
  @IsString()
  @IsNotEmpty()
  room: string;
}
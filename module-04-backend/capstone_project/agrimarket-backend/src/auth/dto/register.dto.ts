import {IsString, IsNotEmpty,MaxLength, IsEmail, MinLength, Matches, IsIn } from 'class-validator';
import { Role } from '../../users/user-role.enum';

export class RegisterDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    name: string

    @IsEmail()
    email: string

    @IsString()
    @MinLength(8)
    @MaxLength(64)
    @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
        message: 'password must have at least one  letter and one number'
    })
    password: string

    @IsIn([Role.Farmer, Role.Buyer])
    role: Role  
}


import {ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments,} from 'class-validator';

@ValidatorConstraint({ name: 'noTest', async: false })
export class NoTestValidator implements ValidatorConstraintInterface {

  validate(value: string): boolean {
    return !value.toLowerCase().includes('test');
  }

  defaultMessage(args: ValidationArguments): string {
    return 'Product name cannot contain the word test';
  }
}
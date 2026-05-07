import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { validate } from 'uuid';

@Injectable()
export class CustomUuidPipe implements PipeTransform {
  transform(value: any, meta: ArgumentMetadata) {
    if (!validate(value)) {
      throw new BadRequestException(`${meta.type} must be a valid UUID`);
    }
    return value;
  }
}

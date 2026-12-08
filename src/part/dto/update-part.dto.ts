import { PartialType } from '@nestjs/mapped-types';
import { RegisterPartDto } from './register-part.dto.js';

export class UpdatePartDto extends PartialType(RegisterPartDto) {}
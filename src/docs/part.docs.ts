import { applyDecorators } from '@nestjs/common';

import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

import { RegisterPartDto } from '../part/dto/register-part.dto.js';
import { UpdatePartDto } from '../part/dto/update-part.dto.js';

export function DocumentPartCreate() {
  return applyDecorators(
    ApiTags('Part'),
    ApiOperation({ summary: 'Register a new part' }),
    ApiBody({ type: RegisterPartDto }),
    ApiResponse({ status: 201, description: 'Part registered successfully' }),
    ApiResponse({ status: 409, description: 'Part already exists' }),
  );
}

export function DocumentPartFindAll() {
  return applyDecorators(
    ApiTags('Part'),
    ApiOperation({ summary: 'Find all registered parts' }),
    ApiResponse({ status: 200, description: 'Parts retrieved successfully' }),
    ApiResponse({ status: 404, description: 'No parts found' }),
  );
}

export function DocumentPartFindByCode() {
  return applyDecorators(
    ApiTags('Part'),
    ApiOperation({ summary: 'Find a part by SAP code' }),
    ApiParam({ name: 'part_code', example: '13571642-00' }),
    ApiResponse({ status: 200, description: 'Part found successfully' }),
    ApiResponse({ status: 404, description: 'Part not found' }),
  );
}

export function DocumentPartUpdate() {
  return applyDecorators(
    ApiTags('Part'),
    ApiOperation({ summary: 'Update a registered part' }),
    ApiParam({ name: 'id', example: 1 }),
    ApiBody({ type: UpdatePartDto }),
    ApiResponse({ status: 200, description: 'Part updated successfully' }),
    ApiResponse({ status: 404, description: 'Part not found' }),
  );
}

export function DocumentPartDelete() {
  return applyDecorators(
    ApiTags('Part'),
    ApiOperation({ summary: 'Delete a registered part' }),
    ApiParam({ name: 'part_code', example: '13571642-00' }),
    ApiResponse({ status: 200, description: 'Part deleted successfully' }),
    ApiResponse({ status: 404, description: 'Part not found' }),
  );
}

import { ApiProperty } from "@nestjs/swagger";

export class RegisterPartDto {
    @ApiProperty({ example: 'Tela PAD', description: 'Name of the part' })
    part_name: string;
    @ApiProperty({ example: '13600610-00', description: 'Code of the part' })
    part_code: string
}
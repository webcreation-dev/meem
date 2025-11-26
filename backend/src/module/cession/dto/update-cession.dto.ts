import { ApiProperty, PartialType } from '@nestjs/swagger';

export class UpdateCessionDto {
  @ApiProperty({ example: 'PSXXXXXX' })
  application_ref: string;
  @ApiProperty({ example: 12300, required: false })
  amount: number;
}

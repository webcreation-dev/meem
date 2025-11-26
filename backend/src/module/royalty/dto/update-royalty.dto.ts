import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateRoyaltyDto } from './create-royalty.dto';

export class UpdateRoyaltyDto {
  @ApiProperty({ example: 'PSXXXXXX' })
  application_id: string;
  @ApiProperty({ example: 1230000, required: false })
  montant_final: number;
}

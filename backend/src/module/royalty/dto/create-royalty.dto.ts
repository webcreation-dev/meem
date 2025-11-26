import { ApiProperty } from '@nestjs/swagger';
import { STATUSROYALTY } from '../entities/royalty.entity';

export class CreateRoyaltyDto {
  @ApiProperty({ enum: STATUSROYALTY })
  status: STATUSROYALTY;

  @ApiProperty({ example: 1230000, required: false })
  montant_final: number;

  @ApiProperty({ example: 1230000, required: false })
  amount: number;

  @ApiProperty({ nullable: true })
  unit: string;

  @ApiProperty({ example: 1230000, required: false })
  unitPrice: number;

  @ApiProperty({ example: '2024-08-14' })
  date: string;

  @ApiProperty({ example: 'xxxxxxx' })
  application_id: string;

  @ApiProperty({ example: 'PSXXXXXX' })
  application_ref: string;

  @ApiProperty({ example: 'AA' })
  nom_entreprise: string;

  @ApiProperty({ example: 'A' })
  nom_promoteur: string;

  @ApiProperty({ example: 'A' })
  prenom_promoteur: string;

  @ApiProperty({ example: 'a' })
  activites_structure: string;

  @ApiProperty({ example: 'a' })
  ref_autorisation: string;

  @ApiProperty({ example: 'a' })
  departement: string;

  @ApiProperty({ example: 'a' })
  commune: string;

  @ApiProperty({ example: 'a' })
  arrondissement: string;

  @ApiProperty({ example: '123' })
  telephone: string;

  @ApiProperty({ example: 'a@a.bj' })
  Email: string;

  @ApiProperty({ example: 'eau_potable' })
  categorie: string;

  @ApiProperty({ example: 'eau_potable' })
  usage: string;

  @ApiProperty({ example: '123' })
  volume: number;
}

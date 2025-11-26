import { ApiProperty } from '@nestjs/swagger';

export class CreateCessionDto {
  @ApiProperty({ nullable: true })
  citizenPortalToken: string;

  @ApiProperty({ nullable: true })
  application_ref: string;

  @ApiProperty({ nullable: true })
  application_id: string;

  @ApiProperty()
  type_demande: string;

  @ApiProperty({ type: 'date' })
  date: string;

  @ApiProperty()
  nom: string;

  @ApiProperty()
  prenom: string;

  @ApiProperty()
  departement: string;

  @ApiProperty()
  commune: string;

  @ApiProperty({ name: 'quartier_village' })
  quartierVillage: string;

  @ApiProperty()
  telephone: string;

  @ApiProperty()
  Email: string;

  @ApiProperty({ type: 'text', nullable: true })
  description: string;

  @ApiProperty()
  zip: string;

  @ApiProperty({ required: false })
  files: string[];
}

import { ApiProperty } from '@nestjs/swagger';
import {
  STATUSAPPLICATION,
  TYPESAPPLICATION,
} from '../entities/application.entity';

export class CreateApplicationDto {
  @ApiProperty()
  application_ref: string;

  @ApiProperty()
  application_id: string;

  @ApiProperty()
  citizenPortalToken: string;

  @ApiProperty()
  zip: string;

  @ApiProperty({ required: false })
  files: string[];

  @ApiProperty({ enum: TYPESAPPLICATION })
  type_demande: TYPESAPPLICATION;

  status: STATUSAPPLICATION;

  @ApiProperty()
  intitule_activite: string;

  @ApiProperty()
  prenom: string;
  @ApiProperty()
  nom: string;
  @ApiProperty()
  numero_cip_cin_passeport: string;
  @ApiProperty()
  numero_dossier: string;
  @ApiProperty()
  nationalite: string;
  @ApiProperty()
  date_naissance: string;
  @ApiProperty()
  lieu_naissance: string;
  @ApiProperty()
  date_reception: string;
  @ApiProperty()
  numero_telephone: string;
  @ApiProperty()
  email: string;

  @ApiProperty()
  nom_structure: string;
  @ApiProperty()
  statut_juridique: string;
  @ApiProperty()
  numero_registre_commerce: string;
  @ApiProperty()
  certificat_conformite_environnementale: string;

  @ApiProperty()
  commune: string;
  @ApiProperty()
  arrondissement: string;
  @ApiProperty()
  village_quartier: string;

  @ApiProperty()
  latitude_X: string;
  @ApiProperty()
  longitude_Y: string;

  @ApiProperty()
  titre_foncier: boolean;
  @ApiProperty()
  titre_justificatif_propriete: boolean;
  @ApiProperty()
  bail: boolean;

  @ApiProperty()
  delivree_par_maire: boolean;

  @ApiProperty()
  nombre_ouvrage: string;
  @ApiProperty()
  debit_sollicite_m3_j: string;
  @ApiProperty()
  volume_journalier_estime: string;

  @ApiProperty()
  forage: boolean;
  @ApiProperty()
  puits: boolean;
  @ApiProperty()
  bassin: boolean;
  @ApiProperty()
  digue: boolean;
  @ApiProperty()
  retenue: boolean;
  @ApiProperty()
  piezometre: boolean;

  @ApiProperty()
  agricole: boolean;
  @ApiProperty()
  industriel: boolean;
  @ApiProperty()
  genie_civil: boolean;
  @ApiProperty()
  touristique: boolean;
  @ApiProperty()
  mixte_ou_autre: string;
}

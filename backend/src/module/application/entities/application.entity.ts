import { BaseEntity } from 'src/common/base/base.entity';
import { Stage } from 'src/module/stage/entities/stage.entity';
import { Column, Entity, JoinColumn, OneToMany, OneToOne } from 'typeorm';

export enum TYPESAPPLICATION {
  AUTORISATION = 'AUTORISATION',
  EXPLOITATION = 'EXPLOITATION',
}

export enum STATUSAPPLICATION {
  REQUESTED = 'REQUESTED',
  UPDATED = 'UPDATED',
  ISSUED = 'ISSUED',
  REJECTED = 'REJECTED',
}

@Entity()
export class Application extends BaseEntity {
  @Column({ nullable: true })
  comment: string;

  @Column({ nullable: true })
  application_ref: string;

  @Column({ unique: true })
  application_id: string;

  @Column({ nullable: true })
  officialDocument: string;

  @Column({ enum: STATUSAPPLICATION, nullable: true })
  status: STATUSAPPLICATION;

  @Column({ enum: TYPESAPPLICATION })
  type_demande: TYPESAPPLICATION;

  @Column({ nullable: true })
  citizenPortalToken: string;

  @Column({ nullable: true })
  zip: string;

  @Column({ nullable: true, type: 'json' })
  files: string[];

  @OneToMany(() => Stage, (stage) => stage.application)
  stages: Stage[];

  @OneToOne(() => Stage)
  @JoinColumn()
  lastStage: Stage;

  /** FORM DATA */
  @Column({ nullable: true })
  intitule_activite: string;

  @Column({ nullable: true })
  prenom: string;

  @Column({ nullable: true })
  nom: string;

  @Column({ nullable: true })
  numero_cip_cin_passeport: string;

  @Column({ nullable: true })
  numero_dossier: string;

  @Column({ nullable: true })
  nationalite: string;

  @Column({ nullable: true })
  date_naissance: string;

  @Column({ nullable: true })
  lieu_naissance: string;

  @Column({ nullable: true })
  date_reception: string;

  @Column({ nullable: true })
  numero_telephone: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  nom_structure: string;

  @Column({ nullable: true })
  statut_juridique: string;

  @Column({ nullable: true })
  numero_registre_commerce: string;

  @Column({ nullable: true })
  certificat_conformite_environnementale: string;

  @Column({ nullable: true })
  departement: string;

  @Column({ nullable: true })
  commune: string;

  @Column({ nullable: true })
  arrondissement: string;

  @Column({ nullable: true })
  village_quartier: string;

  @Column({ nullable: true })
  latitude_X: string;

  @Column({ nullable: true })
  longitude_Y: string;

  @Column({ nullable: true })
  titre_foncier: boolean;

  @Column({ nullable: true })
  titre_justificatif_propriete: boolean;

  @Column({ nullable: true })
  bail: boolean;

  @Column({ nullable: true })
  delivree_par_maire: boolean;

  @Column({ nullable: true })
  type_ouvrage: string;

  @Column({ nullable: true })
  nombre_ouvrage: string;

  @Column({ nullable: true })
  debit_sollicite_m3_j: string;

  @Column({ nullable: true })
  volume_journalier_estime: string;

  @Column({ nullable: true })
  forage: boolean;

  @Column({ nullable: true })
  puits: boolean;

  @Column({ nullable: true })
  bassin: boolean;

  @Column({ nullable: true })
  digue: boolean;

  @Column({ nullable: true })
  retenue: boolean;

  @Column({ nullable: true })
  piezometre: boolean;

  @Column({ nullable: true })
  agricole: boolean;

  @Column({ nullable: true })
  industriel: boolean;

  @Column({ nullable: true })
  genie_civil: boolean;

  @Column({ nullable: true })
  touristique: boolean;

  @Column({ nullable: true })
  mixte_ou_autre: string;
}

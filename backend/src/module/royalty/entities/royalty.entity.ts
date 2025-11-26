import { BaseEntity } from '../../../common/base/base.entity';
import { Entity, Column } from 'typeorm';

export enum STATUSROYALTY {
  REQUESTAMOUNT = 'REQUESTAMOUNT',
  ISSUED = 'ISSUED',
}

export enum TYPESAPPLICATION {
  AUTORISATION = 'REDEVANCE',
  EXPLOITATION = 'CESSION',
}

@Entity()
export class Royalty extends BaseEntity {
  @Column({ enum: STATUSROYALTY, default: STATUSROYALTY.ISSUED })
  status: STATUSROYALTY;

  @Column({ enum: TYPESAPPLICATION, nullable: true })
  type_demande: TYPESAPPLICATION;

  @Column({ nullable: true })
  transaction: string;

  @Column()
  application_id: string;

  @Column({ nullable: true })
  application_ref: string;

  @Column({ type: 'date' })
  date: string;

  @Column({ nullable: true })
  unit: string;

  @Column()
  nom_entreprise: string;

  @Column()
  nom_promoteur: string;

  @Column()
  prenom_promoteur: string;

  @Column()
  activites_structure: string;

  @Column()
  ref_autorisation: string;

  @Column()
  departement: string;

  @Column()
  commune: string;

  @Column()
  arrondissement: string;

  @Column()
  telephone: string;

  @Column()
  Email: string;

  @Column()
  categorie: string;

  @Column()
  usage: string;

  @Column()
  volume: number;

  @Column('decimal')
  montant_final: number;

  @Column({ default: 0 })
  amount: number;
}

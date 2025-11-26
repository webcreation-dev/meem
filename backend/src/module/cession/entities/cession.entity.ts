import { BaseEntity } from '../../../common/base/base.entity';
import { Entity, Column } from 'typeorm';

export enum CESSIONSTATUS {
  REQUESTED = 'REQUESTED',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

@Entity()
export class CessionEntity extends BaseEntity {
  @Column({ nullable: true })
  citizenPortalToken: string;

  @Column({ nullable: true })
  application_ref: string;

  @Column({ nullable: true })
  application_id: string;

  @Column()
  type_demande: string;

  @Column({ type: 'date' })
  date: string;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @Column()
  departement: string;

  @Column()
  commune: string;

  @Column({ name: 'quartier_village' })
  quartierVillage: string;

  @Column()
  telephone: string;

  @Column()
  Email: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  zip: string;

  @Column({ nullable: true, type: 'json' })
  files: string[];

  @Column({ default: 0 })
  amount: number;

  @Column({
    enum: CESSIONSTATUS,
    nullable: true,
    default: CESSIONSTATUS.REQUESTED,
  })
  status: CESSIONSTATUS;
}

import { BaseEntity } from 'src/common/base/base.entity';
import { Stage } from 'src/module/stage/entities/stage.entity';
import { Entity, Column, OneToMany } from 'typeorm';

export interface Roles {
  SECRETARY: string;
  COMITY: string;
  DIRECTION: string;
  MINISTRY: string;
}

export const RoleValues: Roles = {
  SECRETARY: 'Secrétariat',
  COMITY: 'Comité',
  DIRECTION: 'Direction',
  MINISTRY: 'Ministre',
};

@Entity()
export class Users extends BaseEntity {
  @Column({ length: 250 })
  firstName: string;

  @Column({ length: 250 })
  lastName: string;

  @Column({ length: 250 })
  email: string;

  @Column('json')
  roles: Roles[];

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToMany(() => Stage, (stage) => stage.user)
  stages: Stage[];
}

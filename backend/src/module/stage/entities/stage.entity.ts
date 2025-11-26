import { all } from 'axios';
import { BaseEntity } from 'src/common/base/base.entity';
import { Application } from 'src/module/application/entities/application.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import {
  Roles,
  RoleValues,
  Users,
} from 'src/module/users/entities/user.entity';
@Entity()
export class Stage extends BaseEntity {
  @Column({ default: 0 })
  order: number;

  @Column({ default: 0 })
  maxOrder: number;

  @Column({ enum: RoleValues, nullable: true })
  name: string;

  @Column({ nullable: true })
  comment: string;

  // webhook status
  @Column({ type: 'boolean', default: false })
  webhookStatus: boolean;

  // webhook response
  @Column({ type: 'json', nullable: true })
  webhookResponse: any;

  @ManyToOne(() => Users, (user) => user.stages)
  user: Users;

  @ManyToOne(() => Application, (app) => app.stages)
  application: Application;
}

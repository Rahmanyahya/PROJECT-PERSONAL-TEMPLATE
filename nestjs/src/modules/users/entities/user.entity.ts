import { BaseEntity } from 'src/common/base/base.entity';
import { Column, Entity } from 'typeorm';


@Entity()
export class User extends BaseEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: true })
  isActive: boolean;
}

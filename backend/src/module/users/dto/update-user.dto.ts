import { ApiProperty } from '@nestjs/swagger';
import { Roles } from '../entities/user.entity';

export class UpdateUserDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  roles: Roles[];

  @ApiProperty()
  isActive: boolean;
}

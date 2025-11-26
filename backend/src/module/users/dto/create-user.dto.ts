import { ApiProperty } from '@nestjs/swagger';
import { Roles } from '../entities/user.entity';

export class CreateUserDto {
  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  roles: Roles[];
}

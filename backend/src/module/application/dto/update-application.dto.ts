import { ApiProperty } from '@nestjs/swagger';
import { STATUSAPPLICATION } from '../entities/application.entity';

export class UpdateApplicationDto {
  @ApiProperty({ enum: STATUSAPPLICATION })
  status: STATUSAPPLICATION;
  @ApiProperty()
  application_id: string;
}

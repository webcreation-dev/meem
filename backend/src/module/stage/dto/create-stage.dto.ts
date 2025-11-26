import { ApiProperty } from '@nestjs/swagger';
import { STATUSAPPLICATION } from 'src/module/application/entities/application.entity';

export class CreateStageDto {
  @ApiProperty()
  comment: string;

  @ApiProperty()
  application_id: string;

  @ApiProperty({ enum: STATUSAPPLICATION })
  status: STATUSAPPLICATION;
}

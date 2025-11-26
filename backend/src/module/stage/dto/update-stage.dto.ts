import { ApiProperty } from '@nestjs/swagger';
import { STATUSAPPLICATION } from 'src/module/application/entities/application.entity';

export class UpdateStageDto {
  @ApiProperty({ enum: STATUSAPPLICATION })
  status: STATUSAPPLICATION;

  @ApiProperty()
  comment: string;

  @ApiProperty()
  application_id: string;

  @ApiProperty()
  webhookStatus: boolean;

  @ApiProperty()
  webhookResponse: any;
}

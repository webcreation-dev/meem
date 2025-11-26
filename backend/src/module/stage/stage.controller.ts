import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  Req,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { StageService } from './stage.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { ApplicationService } from '../application/application.service';
import { AuthGuard } from 'src/guard/auth.guard';
import { ApiHeader } from '@nestjs/swagger';
import { STATUSAPPLICATION } from '../application/entities/application.entity';
import { STAGEVALUES } from './entities/stagevalue';
import { Stage } from './entities/stage.entity';
import { max } from 'rxjs';

@Controller('stage')
@ApiHeader({
  name: 'accesskey',
  description: 'access key from login',
})
export class StageController {
  private logger = new Logger(StageController.name);
  constructor(
    private readonly stageService: StageService,
    private readonly applicationService: ApplicationService,
  ) {}

  @Get()
  findAll() {
    return STAGEVALUES;
  }

  /**
   * create a stage for an application and validate it with the current user role
   * @param req
   * @param createStageDto
   * @returns
   */
  @Post('/validate')
  @UseGuards(AuthGuard)
  async create(@Req() req: any, @Body() createStageDto: CreateStageDto) {
    console.log('createStageDto', createStageDto);
    const application = await this.applicationService.findOne({
      application_id: createStageDto.application_id,
    });
    if (!application) {
      throw new HttpException('Application not found', HttpStatus.BAD_REQUEST);
    }
    application.comment = createStageDto.comment;
    if (
      application.status === STATUSAPPLICATION.ISSUED ||
      application.status === STATUSAPPLICATION.REJECTED
    ) {
      throw new HttpException(
        'Application already closed',
        HttpStatus.BAD_REQUEST,
      );
    }
    let stage: Stage;
    if (
      createStageDto.status &&
      createStageDto.status === STATUSAPPLICATION.UPDATED
    ) {
      // update application status only
      await this.applicationService.updateStatus(application.id, {
        status: createStageDto.status,
        comment: createStageDto.comment,
      } as any);
      application.status = createStageDto.status;
    } else if (
      createStageDto.status &&
      createStageDto.status === STATUSAPPLICATION.REJECTED
    ) {
      await this.applicationService.updateStatus(application.id, {
        status: STATUSAPPLICATION.REJECTED,
        comment: createStageDto.comment,
      } as any);
    } else {
      // process to next stage and update application status
      console.log('GOTO TO next stage', application.application_id);
      stage = await this.stageService.processToNextStage(
        createStageDto,
        application,
        req.roles,
        req.user,
      );
      this.logger.log('stage order', stage.order, stage.maxOrder);
      application.status =
        stage.order === stage.maxOrder
          ? STATUSAPPLICATION.ISSUED
          : application.status;
      await this.applicationService.updateStatus(application.id, {
        lastStage: stage,
        status: application.status,
        comment: createStageDto.comment,
      } as any);
      if (application.status === STATUSAPPLICATION.ISSUED) {
        application.status = createStageDto.status;
        await this.stageService.sendEventToCitizenPortal(stage, application);
      }
    }
    return stage;
  }

  /**
   * Decision stage for an application make only for citizen portal
   */
  @Post('/test/decision')
  async applyDecision(@Body() createStageDto: CreateStageDto) {
    const application = await this.applicationService.findOne({
      application_id: createStageDto.application_id,
    });
    if (!application) {
      throw new HttpException('Application not found', HttpStatus.BAD_REQUEST);
    }
    const stage = {
      maxOrder: 4,
      order: 4,
      comment: createStageDto.comment,
      id: 1,
      webhookResponse: {},
      webhookStatus: true,
      name: '',
      user: { id: 1 } as any,
      application: {} as any,
      isDeleted: false,
      createdAt: undefined,
      updatedAt: undefined,
    };
    application.status = createStageDto.status;
    await this.stageService.sendEventToCitizenPortal(stage, application);
    return stage;
  }
}

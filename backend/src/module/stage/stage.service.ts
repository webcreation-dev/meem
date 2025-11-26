import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { UpdateStageDto } from './dto/update-stage.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stage } from './entities/stage.entity';
import axios, { AxiosResponse } from 'axios';
import {
  getMaxStageOrder,
  getNextStage,
  StageValue,
  StageValues,
} from './entities/stagevalue';
import { CreateStageDto } from './dto/create-stage.dto';
import {
  Application,
  STATUSAPPLICATION,
} from '../application/entities/application.entity';

@Injectable()
export class StageService {
  private logger = new Logger(StageService.name);
  constructor(
    @InjectRepository(Stage)
    private stageRepository: Repository<Stage>,
  ) {}

  async findLastStage(applicationId: string) {
    return await this.stageRepository.findOne({
      where: { application: { application_id: applicationId } },
      order: { order: 'DESC' },
    });
  }
  async sendEventToCitizenPortal(stage: Stage, application: Application) {
    const decision = {};
    decision[STATUSAPPLICATION.UPDATED] = 'updated';
    decision[STATUSAPPLICATION.REJECTED] = 'rejected';
    decision[STATUSAPPLICATION.ISSUED] = 'accepted';
    let response: AxiosResponse = {
      data: undefined,
      status: 0,
      statusText: '',
      headers: undefined,
      config: undefined,
    };
    let status = false;
    try {
      const headers = {
        'Application-Id': application.application_id,
        Token: application.citizenPortalToken,
      };
      const body = {
        decision: decision[application.status] || 'rejected',
        officialComment: application.comment,
        content: 'Votre demande a été traitée',
      };
      this.logger.log('Sending event to citizen portal %o %o', headers, body);
      response = await axios.post(
        process.env.CITIZEN_PORTAL_CALLBACK_URL,
        body,
        {
          headers,
        },
      );
      status = true;
    } catch (error) {
      console.error(
        'Error while sending event to citizen portal %o',
        error.message,
      );
      response.data = { error: error.message };
    }
    if (stage) {
      await this.update(stage.id, {
        webhookStatus: status,
        webhookResponse: response.data,
      });
    }
    return { status, response: response.data };
  }

  // Check if user role is in stage roles
  checkRole(stage: StageValue, userRole: string[]): boolean {
    this.logger.log('Role %o stage %o', stage, userRole);
    let find = false;
    stage.allowed.forEach((role) => {
      if (userRole.includes(role)) {
        find = true;
      }
    });
    return find;
  }

  async processToNextStage(
    createStageDto: CreateStageDto,
    application: Application,
    roles: string[],
    userId: string,
  ): Promise<Stage> {
    let currentStage: any = await this.findLastStage(
      createStageDto.application_id,
    );

    console.log('currentStage', currentStage);
    if (!currentStage) {
      currentStage = { order: 0, status: STATUSAPPLICATION.REQUESTED };
    }
    const maxOrder = getMaxStageOrder();

    console.log('Currente order', currentStage.order, 'maxOrder', maxOrder);

    if (currentStage.order === maxOrder) {
      throw new HttpException('validation Bad Request', HttpStatus.BAD_REQUEST);
    }

    const nextStage = getNextStage(currentStage);

    this.logger.log('currentStage %o nextStage %o', currentStage, nextStage);

    if (!this.checkRole(nextStage, roles)) {
      throw new HttpException(
        'validation Unauthorized',
        HttpStatus.UNAUTHORIZED,
      );
    }

    const stage = await this.create({
      comment: createStageDto.comment,
      name: nextStage.name,
      status: currentStage.status,
      order: nextStage.order,
      application,
      user: { id: userId },
    } as any);

    this.logger.log('stage %o', stage);

    stage.maxOrder = maxOrder;
    return stage;
  }

  async create(createStageDto: Stage) {
    return this.stageRepository.save(createStageDto);
  }

  findAll() {
    return `This action returns all stage`;
  }

  findOne(id: number) {
    return `This action returns a #${id} stage`;
  }

  async update(id: number, updateStageDto: Partial<UpdateStageDto>) {
    return await this.stageRepository.update(id, updateStageDto);
  }

  remove(id: number) {
    return `This action removes a #${id} stage`;
  }
}

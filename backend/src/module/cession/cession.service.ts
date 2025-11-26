import { Injectable, Logger } from '@nestjs/common';
import { CreateCessionDto } from './dto/create-cession.dto';
import { CessionEntity, CESSIONSTATUS } from './entities/cession.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import { UpdateCessionDto } from './dto/update-cession.dto';
import { paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class CessionService {
  private logger = new Logger(CessionService.name);
  royaltyRepository: any;
  constructor(
    @InjectRepository(CessionEntity)
    private cessionRepository: Repository<CessionEntity>,
  ) {}

  async searchCession(searchCriteria: string) {
    const queryBuilder = this.cessionRepository.createQueryBuilder('c');
    queryBuilder.where([
      { application_ref: searchCriteria },
      { commune: searchCriteria },
      { nom: searchCriteria },
      { prenom: searchCriteria },
    ]);
    return await paginate<CessionEntity>(queryBuilder, {
      limit: 100,
      page: 1,
    });
  }

  async findAll(
    page: number,
    limit: number,
    fromDate?: string,
    toDate?: string,
    status?: CESSIONSTATUS,
  ) {
    const criteria: any = {};
    if (fromDate && toDate) {
      criteria['createdAt'] = Between(new Date(fromDate), new Date(toDate));
    } else if (fromDate) {
      criteria['createdAt'] = MoreThanOrEqual(new Date(fromDate));
    } else if (toDate) {
      criteria['createdAt'] = LessThanOrEqual(new Date(toDate));
    } else if (status) {
      criteria['status'] = status;
    }
    return await paginate<CessionEntity>(
      this.cessionRepository
        .createQueryBuilder()
        .where(criteria)
        .orderBy(`"createdAt"`, 'DESC'),
      {
        limit,
        page,
      },
    );
  }
  async create(createCessionDto: CreateCessionDto) {
    return await this.cessionRepository.save(createCessionDto);
  }

  async findOne(application_ref: string) {
    return await this.cessionRepository.findOne({ where: { application_ref } });
  }

  async updateAmount(updateCession: UpdateCessionDto) {
    return await this.cessionRepository.update(
      {
        application_ref: updateCession.application_ref,
      },
      {
        amount: updateCession.amount,
        status: CESSIONSTATUS.PENDING,
      },
    );
  }

  async updateStatus(updateCession: UpdateCessionDto) {
    return await this.cessionRepository.update(
      {
        application_ref: updateCession.application_ref,
      },
      {
        status: CESSIONSTATUS.COMPLETED,
      },
    );
  }
}

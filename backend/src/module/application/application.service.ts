import { Injectable } from '@nestjs/common';
import { CreateApplicationDto } from './dto/create-application.dto';
import { Application } from './entities/application.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectRepository(Application)
    private applicationRepository: Repository<Application>,
  ) {}
  async create(createApplicationDto: CreateApplicationDto) {
    return await this.applicationRepository.save(createApplicationDto);
  }

  async findAll(page = 1, limit = 20) {
    return await paginate<Application>(this.applicationRepository, {
      limit,
      page,
    });
  }

  async findAllByType(
    criteria: {
      createdAt: string;
      type_demande: string;
      status: string;
      commune: string;
    },
    page = 1,
    limit = 20,
  ) {
    const queryBuilder = this.applicationRepository.createQueryBuilder('a');
    queryBuilder.where(criteria);
    queryBuilder.orderBy(`"createdAt"`, 'DESC');
    queryBuilder.relation('lastStage');
    return await paginate<Application>(queryBuilder, {
      limit,
      page,
    });
  }

  async findOne(applicationCriteria: FindOptionsWhere<Application>) {
    return await this.applicationRepository.findOne({
      where: applicationCriteria,
      relations: {
        stages: {
          user: true,
        },
        lastStage: true,
      },
    });
  }

  async searchApplications(searchCriteria: string) {
    const queryBuilder = this.applicationRepository.createQueryBuilder('a');
    queryBuilder.where([
      { application_ref: searchCriteria },
      { commune: searchCriteria },
      { nom: searchCriteria },
      { nom_structure: searchCriteria },
    ]);
    return await paginate<Application>(queryBuilder, {
      limit: 100,
      page: 1,
    });
  }

  async updateStatus(id: number, updateApplicationDto: Application) {
    return await this.applicationRepository.update(id, updateApplicationDto);
  }

  async updateApplication(
    id: number,
    createApplicationDto: CreateApplicationDto,
  ) {
    return await this.applicationRepository.update(id, createApplicationDto);
  }

  async count() {
    const countOnType = await this.applicationRepository
      .createQueryBuilder('application')
      .select('application.type_demande', 'type_demande')
      .addSelect('COUNT(application.id)', 'count')
      .groupBy('application.type_demande')
      .getRawMany();

    const countOnStatus = await this.applicationRepository
      .createQueryBuilder('application')
      .select('application.status', 'status')
      .addSelect('COUNT(application.id)', 'count')
      .groupBy('application.status')
      .getRawMany();
    return { countOnType, countOnStatus };
  }

  remove(id: number) {
    return `This action removes a #${id} application`;
  }
}

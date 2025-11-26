import { Injectable, Logger } from '@nestjs/common';
import { CreateRoyaltyDto } from './dto/create-royalty.dto';
import { UpdateRoyaltyDto } from './dto/update-royalty.dto';
import { Royalty, RoyaltyCategory } from './royalty.interface';
import ROYALTIES from './royalty.data';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, LessThanOrEqual, MoreThanOrEqual, Repository } from 'typeorm';
import {
  Royalty as RoyaltyEntity,
  STATUSROYALTY,
} from './entities/royalty.entity';
import { paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class RoyaltyService {
  private logger = new Logger(RoyaltyService.name);
  constructor(
    @InjectRepository(RoyaltyEntity)
    private royaltyRepository: Repository<RoyaltyEntity>,
  ) {}

  calculateRoyalty(royalty: Royalty, volume: number): number {
    return (volume || 0) * royalty.costPerUnit;
  }

  findRoyalty(categoryName: string, usage: string): Royalty {
    for (const category of ROYALTIES) {
      if (category.name === categoryName) {
        const activity = category.activities.find(
          (activity) => activity.usage === usage,
        );
        if (activity) {
          return activity;
        }
      }
    }
    return null;
  }

  async create(createRoyaltyDto: CreateRoyaltyDto) {
    const royaltyData = this.findRoyalty(
      createRoyaltyDto.categorie,
      createRoyaltyDto.usage,
    );
    if (!royaltyData) {
      throw new Error('Royalty usage not found');
    }
    const totalRoyalty = this.calculateRoyalty(
      royaltyData,
      createRoyaltyDto.volume,
    );

    createRoyaltyDto.amount = totalRoyalty;
    createRoyaltyDto.unitPrice = royaltyData.costPerUnit;
    createRoyaltyDto.montant_final = totalRoyalty;
    createRoyaltyDto.status = STATUSROYALTY.REQUESTAMOUNT;
    createRoyaltyDto.unit = royaltyData.unit;

    const royalty = await this.royaltyRepository.save(createRoyaltyDto);
    return royalty;
  }

  async findAll(
    page = 1,
    limit = 20,
    fromDate?: string,
    toDate?: string,
    departement?: string,
  ) {
    const criteria: any = {};
    if (fromDate && toDate) {
      criteria['createdAt'] = Between(new Date(fromDate), new Date(toDate));
    } else if (fromDate) {
      criteria['createdAt'] = MoreThanOrEqual(new Date(fromDate));
    } else if (toDate) {
      criteria['createdAt'] = LessThanOrEqual(new Date(toDate));
    }
    if (departement) {
      criteria['departement'] = departement;
    }
    return await paginate<RoyaltyEntity>(
      this.royaltyRepository
        .createQueryBuilder()
        .where(criteria)
        .orderBy(`"createdAt"`, 'DESC'),
      {
        limit,
        page,
      },
    );
  }

  async searchRoyalty(searchCriteria: string) {
    const queryBuilder = this.royaltyRepository.createQueryBuilder('r');
    queryBuilder.where([
      { application_ref: searchCriteria },
      { commune: searchCriteria },
      { nom_promoteur: searchCriteria },
      { departement: searchCriteria },
    ]);
    return await paginate<RoyaltyEntity>(queryBuilder, {
      limit: 100,
      page: 1,
    });
  }

  async getRoyaltiesByCustomer(criteria: string, page: number, limit: number) {
    return await paginate<RoyaltyEntity>(
      this.royaltyRepository
        .createQueryBuilder()
        .where({ nom_entreprise: criteria }),
      {
        limit,
        page,
      },
    );
  }

  async update(updateRoyaltyDto: UpdateRoyaltyDto) {
    const royalty: RoyaltyEntity = await this.royaltyRepository.findOne({
      where: { application_id: updateRoyaltyDto.application_id },
    });
    if (!royalty) {
      throw new Error('Royalty not found');
    }
    if (updateRoyaltyDto.montant_final != royalty.amount) {
      throw new Error('Amount not match');
    }
    return this.royaltyRepository.update(
      { application_id: updateRoyaltyDto.application_id },
      { status: STATUSROYALTY.ISSUED },
    );
  }

  async count() {
    const result = await this.royaltyRepository
      .createQueryBuilder('royalty')
      .select('royalty.departement', 'departement')
      .addSelect('COUNT(royalty.id)', 'count')
      .groupBy('royalty.departement')
      .getRawMany();

    const total = result.reduce((acc, item: RoyaltyEntity) => {
      return acc + item.amount;
    }, 0);
    return { total, data: result };
  }

  remove(id: number) {
    return `This action removes a #${id} royalty`;
  }
}

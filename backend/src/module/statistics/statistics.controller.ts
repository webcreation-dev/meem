import { Controller, Get, Logger, Query, UseGuards } from '@nestjs/common';
import { RoyaltyService } from '../royalty/royalty.service';
import { ApplicationService } from '../application/application.service';
import { redisSource } from 'src/helpers/redis';
import { AuthGuard } from 'src/guard/auth.guard';
import { ApiHeader, ApiQuery } from '@nestjs/swagger';

@Controller('statistics')
@UseGuards(AuthGuard)
@ApiHeader({
  name: 'accesskey',
  description: 'access key from login',
})
export class StatiticsController {
  private logger = new Logger(StatiticsController.name);
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly royaltyService: RoyaltyService,
  ) {}

  @Get()
  @ApiQuery({ name: 'refresh', type: 'boolean', required: false })
  async getStatistics(@Query('refresh') refresh: boolean) {
    refresh = true;
    const today = new Date().toISOString().split('T')[0];
    const datakey = `${today}-stats`;
    let stats = null;
    if (!refresh) {
      stats = await redisSource.get(datakey, null);
      if (stats) {
        return stats;
      }
    }

    const applications = await this.applicationService.count();
    const royalties = await this.royaltyService.count();
    stats = {
      applications,
      royalties,
    };
    await redisSource.set(datakey, stats);
    return {
      applications,
      royalties,
    };
  }
}

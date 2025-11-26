import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  HttpException,
  Query,
  HttpStatus,
  UseGuards,
  Res,
} from '@nestjs/common';
import { RoyaltyService } from './royalty.service';
import { CreateRoyaltyDto } from './dto/create-royalty.dto';
import { UpdateRoyaltyDto } from './dto/update-royalty.dto';
import { STATUSROYALTY } from './entities/royalty.entity';
import { ApiHeader, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from 'src/guard/auth.guard';
import { query } from 'express';

@Controller('royalty')
export class RoyaltyController {
  constructor(private readonly royaltyService: RoyaltyService) {}

  @Post()
  async create(@Body() createRoyaltyDto: CreateRoyaltyDto) {
    try {
      createRoyaltyDto.application_id = createRoyaltyDto.application_ref;
      return await this.royaltyService.create(createRoyaltyDto);
    } catch (error) {
      throw new HttpException(error.message, 400);
    }
  }

  @Get()
  @ApiQuery({ name: 'fromDate', type: 'date', required: false })
  @ApiQuery({ name: 'toDate', type: 'date', required: false })
  @UseGuards(AuthGuard)
  async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('fromDate') fromDate: string | undefined,
    @Query('toDate') toDate: string | undefined,
    @Query('department') department: string | undefined,
  ) {
    return await this.royaltyService.findAll(
      page,
      limit,
      fromDate,
      toDate,
      department,
    );
  }

  @Get('search')
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  @UseGuards(AuthGuard)
  async search(@Query('searchCriteria') searchCriteria: string) {
    try {
      return await this.royaltyService.searchRoyalty(searchCriteria);
    } catch (error) {
      throw new HttpException(
        'Error searching for royalty',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Put('/validate')
  async update(@Body() updateRoyaltyDto: UpdateRoyaltyDto) {
    await this.royaltyService.update(updateRoyaltyDto);
    return {
      application_id: updateRoyaltyDto.application_id,
      status: STATUSROYALTY.ISSUED,
    };
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.royaltyService.remove(+id);
  }

  /** Get royalties by name or email */
  @Get('customer')
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  @ApiQuery({ name: 'criteria', type: 'string', required: true })
  @UseGuards(AuthGuard)
  async getRoyaltiesByCustomer(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('criteria') criteria: string,
  ) {
    return await this.royaltyService.getRoyaltiesByCustomer(
      criteria,
      page,
      limit,
    );
  }

  /** Download all data in csv */
  @Get('download')
  @UseGuards(AuthGuard)
  async downloadAll(@Res() res: any) {
    const data = await this.royaltyService.findAll();
    const csv = ''; //this.applicationService.convertToCSV(data);
    res.setHeader(
      'Content-disposition',
      'attachment; filename=applications.csv',
    );
    res.set('Content-Type', 'text/csv');
    res.status(200).send(csv);
  }
}

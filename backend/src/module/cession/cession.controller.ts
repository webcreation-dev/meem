import { CessionService } from './cession.service';
import { CreateCessionDto } from './dto/create-cession.dto';
import { AuthGuard } from 'src/guard/auth.guard';
import {
  Controller,
  Get,
  Post,
  Body,
  Headers,
  HttpException,
  Query,
  HttpStatus,
  UseGuards,
  Put,
} from '@nestjs/common';
import { ApiHeader, ApiQuery } from '@nestjs/swagger';
import { unZipFromUri } from 'src/helpers/unzip';
import { UpdateCessionDto } from './dto/update-cession.dto';
import axios, { AxiosResponse } from 'axios';
import { CESSIONSTATUS } from './entities/cession.entity';

@Controller('cession')
export class CessionController {
  constructor(private readonly cessionService: CessionService) {}

  @Post()
  async create(
    @Body() createCessionDto: CreateCessionDto,
    @Headers('application-id') applicationId: string,
    @Headers('response-token') token: string,
  ) {
    try {
      createCessionDto.application_id = applicationId;
      createCessionDto.citizenPortalToken = token;
      createCessionDto.files = await unZipFromUri(createCessionDto.zip);
      return await this.cessionService.create(createCessionDto);
    } catch (error) {
      throw new HttpException(error.message, 400);
    }
  }

  @Put()
  async updateAmount(@Body() updateCessionDto: UpdateCessionDto) {
    try {
      const cession = await this.cessionService.findOne(
        updateCessionDto.application_ref,
      );
      if (!cession) {
        throw new HttpException('Cession not found', 404);
      }
      await this.cessionService.updateAmount(updateCessionDto);
      const headers = {
        'Application-Id': cession.application_id,
        Token: cession.citizenPortalToken,
      };
      const body = {
        decision: 'accept',
        officialComment: 'Montant défini',
        content: updateCessionDto.amount,
      };

      const pnsResponse: AxiosResponse = await axios.post(
        process.env.CITIZEN_PORTAL_CALLBACK_URL,
        body,
        {
          headers,
        },
      );
      return pnsResponse.data;
    } catch (error) {
      console.log(error);
      throw new HttpException(
        "L'envoi du montant au service public à échouer",
        400,
      );
    }
  }

  @Put('validate')
  async validatePayment(@Body() updateCessionDto: UpdateCessionDto) {
    try {
      const cession = await this.cessionService.findOne(
        updateCessionDto.application_ref,
      );
      if (!cession) {
        throw new HttpException('Cession not found', 404);
      }
      await this.cessionService.updateStatus(updateCessionDto);
      return 'Payment validated';
    } catch (error) {
      console.log(error);
      throw new HttpException(error.message, 400);
    }
  }

  @Get()
  @ApiQuery({ name: 'fromDate', type: 'date', required: false })
  @ApiQuery({ name: 'toDate', type: 'date', required: false })
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  @UseGuards(AuthGuard)
  async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('fromDate') fromDate: string | undefined,
    @Query('toDate') toDate: string | undefined,
    @Query('status') status: CESSIONSTATUS | undefined,
  ) {
    return await this.cessionService.findAll(
      page,
      limit,
      fromDate,
      toDate,
      status,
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
      return await this.cessionService.searchCession(searchCriteria);
    } catch (error) {
      throw new HttpException(
        'Error searching for royalty',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}

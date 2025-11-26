import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  UseGuards,
  Put,
  HttpException,
  HttpStatus,
  Headers,
  Logger,
  Res,
} from '@nestjs/common';
import { ApplicationService } from './application.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import {
  Application,
  STATUSAPPLICATION,
  TYPESAPPLICATION,
} from './entities/application.entity';
import { AuthGuard } from 'src/guard/auth.guard';
import { ApiHeader, ApiQuery } from '@nestjs/swagger/dist';
import { Between, ILike, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { unZipFromUri } from '../../helpers/unzip';

@Controller('application')
export class ApplicationController {
  private logger = new Logger(ApplicationController.name);
  constructor(private readonly applicationService: ApplicationService) {}

  @Post()
  async create(
    @Headers('application-id') applicationId: string,
    @Headers('response-token') token: string,
    @Body() createApplicationDto: CreateApplicationDto,
    @Res() res,
  ) {
    createApplicationDto.citizenPortalToken = token;
    createApplicationDto.application_id = applicationId;
    createApplicationDto.files = await unZipFromUri(createApplicationDto.zip);
    const application = await this.applicationService.create({
      ...createApplicationDto,
      status: STATUSAPPLICATION.REQUESTED,
    });
    return res.status(200).send(application);
  }

  @Get()
  @UseGuards(AuthGuard)
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  @ApiQuery({ name: 'type', enum: TYPESAPPLICATION, required: false })
  @ApiQuery({ name: 'status', enum: STATUSAPPLICATION, required: false })
  @ApiQuery({ name: 'department', required: false })
  @ApiQuery({ name: 'fromDate', type: 'date', required: false })
  @ApiQuery({ name: 'toDate', type: 'date', required: false })
  async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('fromDate') fromDate: string | undefined,
    @Query('toDate') toDate: string | undefined,
    @Query('department') department: string | undefined,
    @Query('status') status: STATUSAPPLICATION | undefined,
    @Query('type') type: TYPESAPPLICATION | undefined,
  ) {
    const criteria: any = {};
    if (fromDate && toDate) {
      criteria['createdAt'] = Between(new Date(fromDate), new Date(toDate));
    } else if (fromDate) {
      criteria['createdAt'] = MoreThanOrEqual(new Date(fromDate));
    } else if (toDate) {
      criteria['createdAt'] = LessThanOrEqual(new Date(toDate));
    }

    if (type) {
      criteria['type_demande'] = type;
    }

    if (status) {
      criteria['status'] = status;
    }

    if (department) {
      criteria['departement'] = ILike(`%${department.toLowerCase()}%`);
    }
    return await this.applicationService.findAllByType(criteria, page, limit);
  }

  @Get('search')
  @UseGuards(AuthGuard)
  async search(@Query('searchCriteria') searchCriteria: string) {
    try {
      return await this.applicationService.searchApplications(searchCriteria);
    } catch (error) {
      throw new HttpException(
        'Error searching applications',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get('formvalues')
  @UseGuards(AuthGuard)
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  getDepartements(@Res() res: any) {
    this.logger.debug('getDepartements called');
    return res.status(200).json({
      departments: [
        'ALIBORI',
        'ATACORA',
        'ATLANTIQUE',
        'BORGOU',
        'COLLINES',
        'COUFFO',
        'DONGA',
        'LITTORAL',
        'MONO',
        'OUEME',
        'PLATEAU',
        'ZOU',
      ],
    });
  }

  @Post('/official-document')
  async updateWithOfficialDocument(
    @Body() data: { application_ref: string; document: string },
  ) {
    const application = await this.applicationService.findOne({
      application_ref: data.application_ref,
    });
    if (!application) {
      throw new HttpException('Application not found', HttpStatus.BAD_REQUEST);
    }

    //TODO check MINISTER AUTHORIZATION
    await this.applicationService.updateStatus(application.id, {
      officialDocument: data.document,
      status: STATUSAPPLICATION.ISSUED,
    } as Application);

    return data;
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  findOne(@Param('id') id: string) {
    return this.applicationService.findOne({ application_id: id });
  }

  @Put()
  async update(
    @Headers('application-id') applicationId: string,
    @Headers('response-token') token: string,
    @Body() createApplicationDto: CreateApplicationDto,
  ) {
    if (!createApplicationDto.application_ref) {
      throw new HttpException(
        'Application ref is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    const application = await this.applicationService.findOne({
      application_ref: createApplicationDto.application_ref,
    });

    if (!application) {
      throw new HttpException('Application not found', HttpStatus.BAD_REQUEST);
    }

    createApplicationDto.citizenPortalToken = token;
    createApplicationDto.application_id = applicationId;
    createApplicationDto.files = await unZipFromUri(createApplicationDto.zip);
    return await this.applicationService.updateApplication(
      application.id,
      createApplicationDto,
    );
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.applicationService.remove(+id);
  }

  /** Download all data in csv */
  @Get('download')
  @UseGuards(AuthGuard)
  async downloadAll(@Res() res: any) {
    const data = await this.applicationService.findAll();
    const csv = ''; //this.applicationService.convertToCSV(data);
    res.setHeader(
      'Content-disposition',
      'attachment; filename=applications.csv',
    );
    res.set('Content-Type', 'text/csv');
    res.status(200).send(csv);
  }
}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
  Query,
  HttpException,
  HttpStatus,
  Logger,
  Res,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AuthGuard } from 'src/guard/auth.guard';
import { Roles, RoleValues } from './entities/user.entity';
import { ApiHeader, ApiQuery } from '@nestjs/swagger';
import { redisSource } from 'src/helpers/redis';
import { Response } from 'express';

@Controller('users')
@UseGuards(AuthGuard)
@ApiHeader({
  name: 'accesskey',
  description: 'access key from login',
})
export class UsersController {
  private logger = new Logger(UsersController.name);
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiQuery({ name: 'role', required: false })
  async findAll(
    @Query('role') role: Roles,
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return await this.usersService.findAll(role, page, limit);
  }

  @Get('/roles')
  findRoles() {
    return Object.entries(RoleValues).map(([key, value]) => ({
      id: key,
      value: value,
    }));
  }

  @Get('/me')
  @UseGuards(AuthGuard)
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  async findOne(@Req() req: Request & { user: number; roles: Roles[] }) {
    return await this.usersService.findOne(req.user);
  }

  @Get('/logout')
  @UseGuards(AuthGuard)
  @ApiHeader({
    name: 'accesskey',
    description: 'access key from login',
  })
  async logout(
    @Req() req: Request & { user: number; roles: Roles[]; userToken: string },
    @Res() res: Response,
  ) {
    await redisSource.set(`${req.userToken}`, null);
    return res.status(301).redirect(process.env.FRONT_URL);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    let user;
    if (!updateUserDto.email) {
      user = await this.usersService.findOne(+id);
      updateUserDto.email = user.email;
    }

    return await this.usersService.updateByEmail(
      updateUserDto.email,
      updateUserDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  @Get('search')
  @UseGuards(AuthGuard)
  async search(@Query('searchCriteria') searchCriteria: string) {
    try {
      return await this.usersService.searchUsers(searchCriteria);
    } catch (error) {
      throw new HttpException(
        'Error searching applications',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}

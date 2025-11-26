import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ILike, Repository } from 'typeorm';
import { Roles, Users } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    if (await this.findBy(createUserDto.email)) {
      throw new HttpException('User already exists', HttpStatus.BAD_REQUEST);
    }
    return await this.usersRepository.save(createUserDto);
  }

  async findAll(role: Roles, page: number, limit: number) {
    const queryBuilder = this.usersRepository.createQueryBuilder('user');
    if (role) {
      queryBuilder.where(`(user.roles)::text like :role`, {
        role: `%${role}%`,
      });
    }
    return await paginate<Users>(queryBuilder, {
      limit,
      page,
    });
  }

  findOne(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }

  findBy(email: string) {
    return this.usersRepository.findOne({ where: { email } });
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(id, updateUserDto);
  }

  updateByEmail(email: string, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(
      {
        email,
      },
      updateUserDto,
    );
  }

  remove(id: number) {
    return this.usersRepository.update(id, { isActive: false });
  }

  async searchUsers(searchCriteria: string) {
    const queryBuilder = this.usersRepository.createQueryBuilder('a');
    queryBuilder.where([
      { firstName: ILike(searchCriteria) },
      { lastName: ILike(searchCriteria) },
    ]);
    return await paginate<Users>(queryBuilder, {
      limit: 100,
      page: 1,
    });
  }
}

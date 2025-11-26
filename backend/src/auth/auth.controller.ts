import { Controller, Get, Logger, Query, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { jwtDecode } from 'jwt-decode';
import * as qs from 'qs';
import axios from 'axios';
import { redisSource } from '../helpers/redis';
import { Response } from 'express';
import { UsersService } from 'src/module/users/users.service';
import * as jwt from 'jsonwebtoken';

@Controller('auth')
export class AuthController {
  private logger = new Logger(AuthController.name);
  private authBody = {
    grant_type: 'authorization_code',
    redirect_uri: process.env.BASE_URL + '/api/auth',
  };
  private options = {
    method: 'POST',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic bWVlbS1lYXU6bWVlbS1lYXU=',
    },
    url: process.env.AUTH_URL,
  };

  constructor(
    private readonly authService: AuthService,
    private readonly userService: UsersService,
  ) {}

  @Get()
  async getAuthCode(
    @Query('code') code: string,
    @Res() res: Response,
  ): Promise<void> {
    try {
      this.logger.log('CODE ' + code);
      const response = await axios({
        ...this.options,
        data: { ...this.authBody, code },
      });
      const jwtValue = jwtDecode(response.data.id_token);
      const user = await this.userService.findBy(jwtValue.sub);
      if (!user || !user.isActive) {
        this.logger.log('USER Login Failed');
        return res
          .status(301)
          .redirect(process.env.FRONT_URL + '?auth=user-failed');
      } else {
        const token = jwt.sign({ id: user.id, roles: user.roles }, '@QEGTUI', {
          expiresIn: '3 hours',
        });
        await redisSource.set(`${code}`, token);
        this.logger.log(process.env.FRONT_URL + '?token=' + code);
        return res
          .status(301)
          .redirect(process.env.FRONT_URL + '?token=' + code);
      }
    } catch (error) {
      this.logger.log(error);
      return res.status(301).redirect(process.env.FRONT_URL + '?auth=failed');
    }
  }
}

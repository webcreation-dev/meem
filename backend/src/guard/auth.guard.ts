import {
  Injectable,
  CanActivate,
  ExecutionContext,
  Logger,
} from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { redisSource } from 'src/helpers/redis';
import { Roles, RoleValues } from 'src/module/users/entities/user.entity';

@Injectable()
export class AuthGuard implements CanActivate {
  private logger = new Logger(AuthGuard.name);
  constructor() {
    /*TODO: add constructor*/
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    this.logger.log('NODE_ENV %s', process.env.NODE_ENV);
    if (process.env.NODE_ENV == 'development') {
      request.user = 1;
      request.roles = [RoleValues.MINISTRY];
      return true;
    }

    const code = request.headers.accesskey;
    const token = await redisSource.get(code, false);
    if (!token) return false;
    try {
      return await new Promise((resolve) => {
        jwt.verify(token.trim(), '@QEGTUI', (err, decoded) => {
          if (err) {
            if (err.name == 'TokenExpiredError') {
              this.logger.log('Token expired', err);
              //TODO refresh token
              resolve(false);
            }
            resolve(false);
          } else {
            request.userToken = code;
            request.user = decoded.id;
            request.roles = decoded.roles;
            resolve(true);
          }
        });
      });
    } catch (error) {
      this.logger.error('Guard error');
      return false;
    }
  }
}

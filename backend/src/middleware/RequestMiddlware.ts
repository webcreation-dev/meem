import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class RequestMiddleware implements NestMiddleware {
  private logger = new Logger('RequestMiddleware');
  use(req: Request, res: Response, next: NextFunction) {
    this.logger.log(
      '-------------Request---------- %o %o %o %o %o %o',
      req.path,
      req.method,
      req.originalUrl,
      req.headers,
      req.params,
      req.body,
    );
    next();
  }
}

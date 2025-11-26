import { MiddlewareConsumer, Module } from '@nestjs/common';
import { FileController } from './file.controller';
import { UsersModule } from './module/users/users.module';
import { ApplicationModule } from './module/application/application.module';
import { pgDatabaseProviders } from './common/config/pg.provider';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { StageModule } from './module/stage/stage.module';
import { RequestMiddleware } from './middleware/RequestMiddlware';
import { LoggerModule } from 'nestjs-pino';
import { RoyaltyModule } from './module/royalty/royalty.module';
import { StatisticModule } from './module/statistics/statistics.module';
import { CessionModule } from './module/cession/cession.module';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        customProps: () => ({
          context: 'HTTP',
        }),
        transport: {
          target: 'pino-pretty',
        },
        autoLogging: false,
        quietResLogger: false,
        quietReqLogger: true,
      },
    }),
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({ ...pgDatabaseProviders }),
    UsersModule,
    AuthModule,
    ApplicationModule,
    StageModule,
    RoyaltyModule,
    StatisticModule,
    CessionModule,
  ],
  controllers: [FileController],
  providers: [],
  exports: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestMiddleware).forRoutes('*');
  }
}

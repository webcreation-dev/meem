import { ConfigModule } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';

export const pgDatabaseProviders: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  useFactory: () => {
    return {
      type: 'postgres',
      host: process.env.PG_HOST,
      port: parseInt(process.env.PG_PORT),
      username: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      database: 'meem-eau',
      entities: [__dirname + '/../../module/**/*.entity{.ts,.js}'],
      synchronize: true,
      logging: false,
    };
  },
};

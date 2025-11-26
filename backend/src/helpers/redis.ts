import { createClient } from 'redis';
import * as Joi from 'joi';
import { Logger } from '@nestjs/common';

const jsonSchema = Joi.string().custom((value, helpers) => {
  try {
    return JSON.parse(value);
  } catch (e) {
    return helpers.error('json.invalid');
  }
}, 'JSON validation');

class RedisSource {
  private logger = new Logger(RedisSource.name);
  private client;
  constructor() {
    const url = process.env.REDIS_BASE_URL;
    this.client = createClient({ url });
    this.client.connect();
    this.client.on('error', (error) => {
      this.logger.error('REDIS ERROR', error, url);
    });
  }

  private reset() {
    this.client = createClient({ url: process.env.REDIS_BASE_URL });
    this.client.connect();
  }

  async set(key: string, value: any) {
    if (typeof value == 'object')
      await this.client.set(key, JSON.stringify(value));
    else await this.client.set(key, value);
  }

  async get(key: string, defaultValue: any) {
    try {
      const result: string = await this.client.get(key);
      const { error, value } = jsonSchema.validate(result);
      if (error) return result;
      return value;
    } catch (err) {
      // return defaultValue;
      return defaultValue;
    }
  }

  async del(key: string) {
    await this.client.del(key);
  }
}

export const redisSource = new RedisSource();

import { Module } from '@nestjs/common';
import MongoDatabaseModule from '@framework/database/mongo/mongo-database.module';

@Module({
  imports: [MongoDatabaseModule],
  exports: [MongoDatabaseModule],
})
export default class ServicesModule {}

import { Module } from '@nestjs/common';
import { GetBooksMongoProvider } from './get-books/get-books.mongo.provider';
import { GetStudentsMongoProvider } from './get-students/get-students.mongo.provider';

@Module({
  imports: [],
  providers: [GetBooksMongoProvider, GetStudentsMongoProvider],
  exports: [GetBooksMongoProvider, GetStudentsMongoProvider],
})
export default class MongoDatabaseModule {}

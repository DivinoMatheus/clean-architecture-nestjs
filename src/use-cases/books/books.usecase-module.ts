import { Module } from '@nestjs/common';
import GetBooksProvider from './get-books/get-books.provider';
import ServicesModule from '@use-cases/services/services.module';

@Module({
  imports: [ServicesModule],
  exports: [GetBooksProvider],
  providers: [GetBooksProvider],
})
export default class BooksUseCaseModule {}

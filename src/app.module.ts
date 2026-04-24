import { Module } from '@nestjs/common';
import BooksController from '@controllers/books.controller';
import StudentsController from '@controllers/students.controller';
import BooksUseCaseModule from '@use-cases/books/books.usecase-module';
import StudentsUseCaseModule from '@use-cases/students/students.usecase-module';

@Module({
  imports: [BooksUseCaseModule, StudentsUseCaseModule],
  controllers: [BooksController, StudentsController],
  providers: [],
})
export class AppModule {}

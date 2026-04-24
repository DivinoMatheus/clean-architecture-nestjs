import { Book } from '@core/entities/book';
import { Controller, Get, Inject } from '@nestjs/common';
import GetBooksUseCase from '@use-cases/books/get-books/get-books.usecase';

@Controller('books')
export default class BooksController {
  constructor(private readonly getBooksUseCase: GetBooksUseCase) {}

  @Get()
  getBooks(): Promise<Book[]> {
    return this.getBooksUseCase.getBooks();
  }
}

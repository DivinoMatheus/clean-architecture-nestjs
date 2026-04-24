import { Book } from '@core/entities/book';
import { Injectable } from '@nestjs/common';
import GetBooksUseCase from './get-books.usecase';
import GetBooksRepository from '@core/interfaces/get-books-repository';

@Injectable()
export default class GetBooksUseCaseImpl implements GetBooksUseCase {
  constructor(private readonly getBooksRepository: GetBooksRepository) {}

  getBooks(): Promise<Book[]> {
    return this.getBooksRepository.getBooks();
  }
}

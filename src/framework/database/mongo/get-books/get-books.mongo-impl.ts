import { Book } from '@core/entities/book';
import { Injectable } from '@nestjs/common';
import GetBooksRepository from '@core/interfaces/get-books-repository';

@Injectable()
export default class GetBooksMongoImpl implements GetBooksRepository {
  getBooks(): Promise<Book[]> {
    return Promise.resolve([
      {
        title: 'Lord of the rings',
        description: 'Frodo is not good enough for mission',
      },
    ]);
  }
}

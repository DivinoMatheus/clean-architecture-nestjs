import { Provider } from '@nestjs/common';
import GetBooksMongoImpl from './get-books.mongo-impl';
import GetBooksRepository from '@core/interfaces/get-books-repository';

export const GetBooksMongoProvider: Provider = {
  provide: GetBooksRepository,
  useClass: GetBooksMongoImpl,
};

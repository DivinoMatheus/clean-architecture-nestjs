import { Provider } from '@nestjs/common';
import GetBooksUseCase from './get-books.usecase';
import GetBooksUseCaseImpl from './get-books.usecase-impl';

const GetBooksProvider: Provider = {
  provide: GetBooksUseCase,
  useClass: GetBooksUseCaseImpl,
};

export default GetBooksProvider;

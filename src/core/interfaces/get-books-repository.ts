import { Book } from '@core/entities/book';

export default abstract class GetBooksRepository {
  abstract getBooks(): Promise<Book[]>;
}

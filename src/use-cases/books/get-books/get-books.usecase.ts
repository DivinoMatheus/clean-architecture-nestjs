import { Book } from '@core/entities/book';
import { Injectable } from '@nestjs/common';

@Injectable()
export default abstract class GetBooksUseCase {
  abstract getBooks(): Promise<Book[]>;
}

import { Provider } from '@nestjs/common';
import GetStudentsMongoImpl from './get-students.mongo-impl';
import GetStudentsRepository from '@core/interfaces/get-students-repository';

export const GetStudentsMongoProvider: Provider = {
  provide: GetStudentsRepository,
  useClass: GetStudentsMongoImpl,
};

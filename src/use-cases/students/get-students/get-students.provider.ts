import { Provider } from '@nestjs/common';
import GetStudentsUseCase from './get-students.usecase';
import GetStudentsUseCaseImpl from './get-students.usecase-impl';

const GetStudentsProvider: Provider = {
  provide: GetStudentsUseCase,
  useClass: GetStudentsUseCaseImpl,
};

export default GetStudentsProvider;

import { Module } from '@nestjs/common';
import GetStudentsProvider from './get-students/get-students.provider';
import ServicesModule from '@use-cases/services/services.module';

@Module({
  imports: [ServicesModule],
  exports: [GetStudentsProvider],
  providers: [GetStudentsProvider],
})
export default class StudentsUseCaseModule {}

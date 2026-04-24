import { Injectable } from '@nestjs/common';
import GetStudentsUseCase from './get-students.usecase';
import { Student } from '@core/entities/student';
import GetStudentsRepository from '@core/interfaces/get-students-repository';

@Injectable()
export default class GetStudentsUseCaseImpl implements GetStudentsUseCase {
  constructor(private readonly getStudentsRepository: GetStudentsRepository) {}

  getStudents(): Promise<Student[]> {
    return this.getStudentsRepository.getStudents();
  }
}

import { Student } from '@core/entities/student';
import { Controller, Get, Inject } from '@nestjs/common';
import GetStudentsUseCase from '@use-cases/students/get-students/get-students.usecase';

@Controller('students')
export default class StudentsController {
  constructor(private readonly getStudentsUseCase: GetStudentsUseCase) {}

  @Get()
  getStudents(): Promise<Student[]> {
    return this.getStudentsUseCase.getStudents();
  }
}

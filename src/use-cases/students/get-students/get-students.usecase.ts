import { Student } from '@core/entities/student';
import { Injectable } from '@nestjs/common';

@Injectable()
export default abstract class GetStudentsUseCase {
  abstract getStudents(): Promise<Student[]>;
}

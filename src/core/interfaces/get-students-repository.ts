import { Student } from '@core/entities/student';

export default abstract class GetStudentsRepository {
  abstract getStudents(): Promise<Student[]>;
}

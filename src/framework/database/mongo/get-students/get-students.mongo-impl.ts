import { Student } from '@core/entities/student';
import { Injectable } from '@nestjs/common';
import GetStudentsRepository from '@core/interfaces/get-students-repository';

@Injectable()
export default class GetStudentsMongoImpl implements GetStudentsRepository {
  getStudents(): Promise<Student[]> {
    return Promise.resolve([
      {
        name: 'John Doe',
        course: 'Science Computer Course',
      },
    ]);
  }
}

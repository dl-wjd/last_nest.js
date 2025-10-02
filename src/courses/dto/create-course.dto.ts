import { IsNotEmpty, IsNumberString, IsString, Length } from 'class-validator';

export class CreateCourseDto {
  @IsNotEmpty()
  @IsString()
  @Length(2, 20)
  name: string;

  @IsNumberString()
  teacherID: number;
}

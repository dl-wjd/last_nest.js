import { IsNotEmpty, IsPhoneNumber, IsString, Length } from 'class-validator';

export class CreateTeacherDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 20)
  name: string;

  @IsNotEmpty()
  @IsPhoneNumber('KR')
  phone: string;
}

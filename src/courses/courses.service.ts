import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Course } from './entities/course.entity';
import { Repository } from 'typeorm';
import { Teacher } from 'src/teachers/entities/teacher.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
  ) {}
  async create(createCourseDto: CreateCourseDto) {
    const { name, teacherID } = createCourseDto;

    const teacher = await this.teacherRepository.findOne({
      where: { id: teacherID },
    });
    if (!teacher) throw new NotFoundException(`그런 쌤 관둠`);

    const course = await this.coursesRepository.create({
      name,
      teacher,
    });
    const newCourse = await this.coursesRepository.save(course);
    return `${newCourse.id}번 ${newCourse.name}수업이 생성되었습니다. `;
  }

  async findAll() {
    const courses = await this.coursesRepository.find({
      relations: ['teacher'],
    });
    return courses;
  }

  async findOne(id: number) {
    const result = await this.coursesRepository.findOne({ where: { id } });
    if (!result) throw new NotFoundException(`그런 수업은 없음`);
    const courses = await this.coursesRepository.find({
      where: { id },
      relations: ['teacher'],
    });
    return courses;
  }

  remove(id: number) {
    return `This action removes a #${id} course`;
  }
}

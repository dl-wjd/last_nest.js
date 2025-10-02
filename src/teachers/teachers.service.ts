import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Teacher } from './entities/teacher.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepository: Repository<Teacher>,
  ) {}

  async create(createTeacherDto: CreateTeacherDto) {
    const { name, phone } = createTeacherDto;
    const result = await this.teacherRepository.save({ name, phone });
    return `${result.id} ${result.name}선생님이 생성 되었습니다.`;
  }

  async findAll() {
    return await this.teacherRepository.find();
  }
  async findOne(id: number) {
    const result = await this.teacherRepository.findOneBy({ id });
    if (!result) throw new NotFoundException(`${id}번호 선생님은 없습니다!`);
    return result;
  }

  async remove(id: number) {
    const result = await this.teacherRepository.findOneBy({ id });
    if (!result) throw new NotFoundException(`${id}번호 선생님은 없습니다!`);

    await this.teacherRepository.delete(result);
    return `${result.id} ${result.name} 선생님은 삭제 되었습니다.`;
  }
}

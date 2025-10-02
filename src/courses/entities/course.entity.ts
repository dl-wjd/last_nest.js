import { Teacher } from 'src/teachers/entities/teacher.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'courses' })
export class Course {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  // 선생님:수업 = [1:N]
  @ManyToMany(() => Teacher, (teacher) => teacher.course)
  // ()=> Teacher - 관계를 맺을 엔티티 클래스를 반환하는 함수
  //(teacher) => teacher.courses - teacher 엔티티에서 courses를 참조하는 속성 지정
  @JoinColumn({ name: 'teacherID', referencedColumnName: 'id' })
  teacher: Teacher;
}

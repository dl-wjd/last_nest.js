import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RoomsModule } from './rooms/rooms.module';
import { Room } from './rooms/entities/room.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarsModule } from './cars/cars.module';
import { Car } from './cars/entities/car.entity';
import { Teacher } from './teachers/entities/teacher.entity';
import { TeachersModule } from './teachers/teachers.module';
import { CoursesModule } from './courses/courses.module';
import { Course } from './courses/entities/course.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // DB종류
      host: 'aws-1-ap-northeast-2.pooler.supabase.com', // DB 실제 있는 곳
      port: 6543, // 포트번호
      username: 'postgres.bapqzyvkonjxdgaqwrtl', // DB 사용자 이름
      password: 'dlwjd0828', // DB 비번
      database: 'postgres', // DB
      entities: [Room, Car, Teacher, Course], // DB에서 사용되는 테이블
      synchronize: false, // 서버와 DB 동기화 여부
      ssl: {
        rejectUnauthorized: false, // SSL 인증서 유효여부
      },
    }),
    RoomsModule,
    CarsModule,
    TeachersModule,
    CoursesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

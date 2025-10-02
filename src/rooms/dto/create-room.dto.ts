import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsPositive,
  Max,
  Min,
} from 'class-validator';

enum RoomsId {
  A = 'A',
  B = 'B',
  C = 'C',
}

export class CreateRoomDto {
  @IsEnum(RoomsId)
  id: 'A' | 'B' | 'C';

  @IsInt()
  @IsPositive()
  @Min(5)
  @Max(30)
  @Type(() => Number)
  capacity: number;

  @IsBoolean()
  @Type(() => Boolean)
  isavailable: boolean;
}

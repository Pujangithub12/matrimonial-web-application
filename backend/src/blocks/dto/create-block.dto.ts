import { IsInt } from 'class-validator';

export class CreateBlockDto {
  @IsInt()
  blockerId: number;

  @IsInt()
  blockedId: number;
}

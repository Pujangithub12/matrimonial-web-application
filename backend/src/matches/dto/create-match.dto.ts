import { IsInt } from 'class-validator';

export class CreateMatchDto {
  @IsInt()
  user1Id: number;

  @IsInt()
  user2Id: number;
}

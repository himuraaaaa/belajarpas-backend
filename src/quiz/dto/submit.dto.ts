import { Type } from 'class-transformer';
import { IsEmail, IsInt, IsString, Min, ValidateNested } from 'class-validator';

export class AnswerDto {
  @IsString()
  questionId!: string;

  @IsInt()
  @Min(0)
  optionIndex!: number;
}

export class SubmitDto {
  @IsString()
  name!: string;

  @IsEmail()
  email!: string;

  @ValidateNested({ each: true })
  @Type(() => AnswerDto)
  answers!: AnswerDto[];
}

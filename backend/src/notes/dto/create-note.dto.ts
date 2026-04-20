import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsBoolean,
  IsOptional,
} from 'class-validator';
export class CreateNoteDto {
  @IsString()
  @IsNotEmpty()
  title: string;
  @IsString()
  @IsNotEmpty()
  content: string;
  @IsBoolean()
  @IsOptional()
  is_archived?: boolean;
  @IsArray()
  @IsOptional()
  categories?: any[];
}

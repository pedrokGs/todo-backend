import { IsString, IsOptional, MaxLength, IsIn, IsEnum } from 'class-validator';
import { TaskStatus } from 'src/common/enums/task-status.enum';
export class UpdateTaskDto {
    @IsString()
    @IsOptional()
    @MaxLength(50)
    title?: string;
    @IsString()
    @IsOptional()
    @MaxLength(200)
    description?: string;
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
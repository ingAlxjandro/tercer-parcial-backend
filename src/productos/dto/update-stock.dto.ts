import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min } from 'class-validator';

export class UpdateStockDto {
  @ApiProperty({
    description: 'Nueva cantidad disponible en inventario',
    example: 25,
    minimum: 0,
    maximum: 2147483647,
    type: 'integer',
  })
  @IsInt()
  @Min(0)
  @Max(2147483647)
  stock!: number;
}
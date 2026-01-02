import { IsEnum, IsInt, IsOptional, IsPositive, IsString } from "class-validator";
import { OrderSide, OrderType } from "../../model/OrderTypes";

export class CreateOrderDto {
  @IsString()
  orderId!: string;

  @IsEnum(OrderSide)
  side!: OrderSide;

  @IsEnum(OrderType)
  type!: OrderType;

  @IsOptional()
  @IsPositive()
  price?: number;

  @IsInt()
  @IsPositive()
  quantity!: number;

  @IsString()
  ownerId!: string;
}

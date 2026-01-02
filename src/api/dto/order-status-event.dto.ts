import { OrderSide, OrderType, OrderStatus } from "../../model/OrderTypes";

export class OrderStatusEventDto {
  orderId!: string;
  side!: OrderSide;
  type!: OrderType;
  price?: number;
  quantity!: number;
  filledQty!: number;
  remainingQty!: number;
  status!: OrderStatus;
  timestamp!: number;
}

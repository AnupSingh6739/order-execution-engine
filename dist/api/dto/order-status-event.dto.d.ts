import { OrderSide, OrderType, OrderStatus } from "../../model/OrderTypes";
export declare class OrderStatusEventDto {
    orderId: string;
    side: OrderSide;
    type: OrderType;
    price?: number;
    quantity: number;
    filledQty: number;
    remainingQty: number;
    status: OrderStatus;
    timestamp: number;
}
//# sourceMappingURL=order-status-event.dto.d.ts.map
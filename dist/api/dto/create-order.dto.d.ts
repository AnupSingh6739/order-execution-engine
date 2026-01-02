import { OrderSide, OrderType } from "../../model/OrderTypes";
export declare class CreateOrderDto {
    orderId: string;
    side: OrderSide;
    type: OrderType;
    price?: number;
    quantity: number;
    ownerId: string;
}
//# sourceMappingURL=create-order.dto.d.ts.map
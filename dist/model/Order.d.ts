import { OrderSide, OrderType, OrderStatus } from "./OrderTypes";
export interface OrderParams {
    orderId: string;
    side: OrderSide;
    type: OrderType;
    price?: number;
    quantity: number;
    ownerId: string;
}
export declare class Order {
    readonly orderId: string;
    readonly side: OrderSide;
    readonly type: OrderType;
    readonly price?: number;
    readonly quantity: number;
    remainingQty: number;
    status: OrderStatus;
    readonly timestamp: number;
    readonly ownerId: string;
    constructor(params: OrderParams);
    isFilled(): boolean;
    fill(qty: number): void;
    cancel(): void;
}
//# sourceMappingURL=Order.d.ts.map
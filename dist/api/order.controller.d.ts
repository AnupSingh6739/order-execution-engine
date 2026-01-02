import { OrderService } from "./order.service";
import { CreateOrderDto } from "./dto/create-order.dto";
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    placeOrder(dto: CreateOrderDto): import("../model/Trade").Trade[];
    cancel(orderId: string): {
        success: boolean;
    };
    getSnapshot(): import("./dto/orderbook-snapshot.dto").OrderBookSnapshotDto;
    getOrder(orderId: string): import("./dto/order-status.dto").OrderStatusDto | {
        error: string;
    };
}
//# sourceMappingURL=order.controller.d.ts.map
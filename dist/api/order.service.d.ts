import { MatchingEngine } from "../engine/MatchingEngine";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrderStatusDto } from "./dto/order-status.dto";
import { TradeGateway } from "../ws/trade.gateway";
import { OrderGateway } from "../ws/order.gateway";
export declare class OrderService {
    private readonly engine;
    private readonly tradeGateway;
    private readonly orderGateway;
    constructor(engine: MatchingEngine, tradeGateway: TradeGateway, orderGateway: OrderGateway);
    placeOrder(dto: CreateOrderDto): import("../model/Trade").Trade[];
    cancelOrder(orderId: string): boolean;
    getOrderBookSnapshot(): import("./dto/orderbook-snapshot.dto").OrderBookSnapshotDto;
    getOrderStatus(orderId: string): OrderStatusDto | null;
}
//# sourceMappingURL=order.service.d.ts.map
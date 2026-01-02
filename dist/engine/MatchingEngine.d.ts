import { Order } from "../model/Order";
import { Trade } from "../model/Trade";
import { OrderBook } from "../book/OrderBook";
export declare class MatchingEngine {
    private readonly orderBook;
    constructor(orderBook: OrderBook);
    processOrder(order: Order): Trade[];
    cancelOrder(orderId: string): boolean;
    private matchBuy;
    private matchSell;
    private executeTrade;
    getOrderBookSnapshot(): import("../api/dto/orderbook-snapshot.dto").OrderBookSnapshotDto;
    getOrderStatus(orderId: string): Order | undefined;
}
//# sourceMappingURL=MatchingEngine.d.ts.map
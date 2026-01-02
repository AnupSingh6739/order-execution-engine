import { Order } from "../model/Order";
import { OrderBookSnapshotDto } from "../api/dto/orderbook-snapshot.dto";
export declare class OrderBook {
    private buyBook;
    private sellBook;
    private orderIndex;
    addOrder(order: Order): void;
    removeOrder(order: Order): void;
    getBestBuy(): Order | undefined;
    getBestSell(): Order | undefined;
    getOrderById(orderId: string): Order | undefined;
    snapshot(): OrderBookSnapshotDto;
}
//# sourceMappingURL=OrderBook.d.ts.map
import { Server } from "socket.io";
import { Order } from "../model/Order";
export declare class OrderGateway {
    server: Server;
    emitOrderUpdate(order: Order): void;
}
//# sourceMappingURL=order.gateway.d.ts.map
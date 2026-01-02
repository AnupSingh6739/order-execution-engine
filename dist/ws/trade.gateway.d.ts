import { Server } from "socket.io";
import { Trade } from "../model/Trade";
export declare class TradeGateway {
    server: Server;
    emitTrades(trades: Trade[]): void;
}
//# sourceMappingURL=trade.gateway.d.ts.map
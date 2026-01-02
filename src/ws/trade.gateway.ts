import {
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import { Server } from "socket.io";
import { Trade } from "../model/Trade";

@WebSocketGateway({ cors: true })
export class TradeGateway {
  @WebSocketServer()
  server!: Server;

  emitTrades(trades: Trade[]) {
    for (const trade of trades) {
      this.server.emit("trade", {
        tradeId: trade.tradeId,
        price: trade.price,
        quantity: trade.quantity,
        buyOrderId: trade.buyOrderId,
        sellOrderId: trade.sellOrderId,
        buyerId: trade.buyerId,
        sellerId: trade.sellerId,
        timestamp: Date.now()
      });
    }
  }
}

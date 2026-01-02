import {
  WebSocketGateway,
  WebSocketServer
} from "@nestjs/websockets";
import { Server } from "socket.io";
import { Order } from "../model/Order";

@WebSocketGateway({ cors: true })
export class OrderGateway {
  @WebSocketServer()
  server!: Server;

  emitOrderUpdate(order: Order) {
    this.server.emit("order_update", {
      orderId: order.orderId,
      side: order.side,
      type: order.type,
      ...(order.price !== undefined && { price: order.price }),
      quantity: order.quantity,
      filledQty: order.quantity - order.remainingQty,
      remainingQty: order.remainingQty,
      status: order.status,
      timestamp: Date.now()
    });
  }
}

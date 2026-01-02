import { Injectable } from "@nestjs/common";
import { MatchingEngine } from "../engine/MatchingEngine";
import { Order } from "../model/Order";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrderStatusDto } from "./dto/order-status.dto";
import { TradeGateway } from "../ws/trade.gateway";
import { OrderGateway } from "../ws/order.gateway";

@Injectable()
export class OrderService {
  constructor(
  private readonly engine: MatchingEngine,
  private readonly tradeGateway: TradeGateway,
  private readonly orderGateway: OrderGateway
) {}



  placeOrder(dto: CreateOrderDto) {
  const start = process.hrtime.bigint(); // high precision time

  const order = new Order({
    orderId: dto.orderId,
    side: dto.side,
    type: dto.type,
    quantity: dto.quantity,
    ownerId: dto.ownerId,
    ...(dto.price !== undefined && { price: dto.price })
  });

  const trades = this.engine.processOrder(order);

  const end = process.hrtime.bigint();
  const latencyMs = Number(end - start) / 1_000_000;

  console.log(`Order execution latency: ${latencyMs.toFixed(3)} ms`);

  this.tradeGateway.emitTrades(trades);
  this.orderGateway.emitOrderUpdate(order);

  return trades;
}




  cancelOrder(orderId: string) {
  const success = this.engine.cancelOrder(orderId);

  if (success) {
    const order = this.engine.getOrderStatus(orderId);
    if (order) {
      this.orderGateway.emitOrderUpdate(order);
    }
  }

  return success;
}


  getOrderBookSnapshot() {
  return this.engine.getOrderBookSnapshot();
}

getOrderStatus(orderId: string): OrderStatusDto | null {
  const order = this.engine.getOrderStatus(orderId);

  if (!order) {
    return null;
  }

  return {
    orderId: order.orderId,
    side: order.side,
    type: order.type,
    quantity: order.quantity,
    filledQty: order.quantity - order.remainingQty,
    remainingQty: order.remainingQty,
    status: order.status,
    ...(order.price !== undefined && { price: order.price }) // ✅ KEY LINE
  };
}



}

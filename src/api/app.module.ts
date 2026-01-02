import { Module } from "@nestjs/common";
import { OrderController } from "./order.controller";
import { OrderService } from "./order.service";
import { OrderBook } from "../book/OrderBook";
import { MatchingEngine } from "../engine/MatchingEngine";
import { TradeGateway } from "../ws/trade.gateway";
import { OrderGateway } from "../ws/order.gateway";

@Module({
  controllers: [OrderController],
  providers: [
  OrderService,
  MatchingEngine,
  OrderBook,
  TradeGateway,
  OrderGateway
]

})
export class AppModule {}

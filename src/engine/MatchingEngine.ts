import { Order } from "../model/Order";
import { Trade } from "../model/Trade";
import { OrderBook } from "../book/OrderBook";
import { OrderSide, OrderStatus, OrderType } from "../model/OrderTypes";
import { Injectable } from "@nestjs/common";

let tradeCounter = 1;

@Injectable()
export class MatchingEngine {
  constructor(private readonly orderBook: OrderBook) {}

  processOrder(order: Order): Trade[] {
    const trades: Trade[] = [];

    if (order.side === OrderSide.BUY) {
      this.matchBuy(order, trades);
    } else {
      this.matchSell(order, trades);
    }

    // Only LIMIT orders with remaining qty rest on book
    if (order.remainingQty > 0 && order.type === OrderType.LIMIT) {
      this.orderBook.addOrder(order);
    }

    return trades;
  }

  cancelOrder(orderId: string): boolean {
    const order = this.orderBook.getOrderById(orderId);
    if (!order) return false;
    if (order.status !== OrderStatus.OPEN) return false;

    this.orderBook.removeOrder(order);
    order.cancel();
    return true;
  }

  /* ================= BUY SIDE ================= */

  private matchBuy(order: Order, trades: Trade[]) {
    while (order.remainingQty > 0) {
      const bestSell = this.orderBook.getBestSell();
      if (!bestSell) break;

      // LIMIT BUY price check
      if (
        order.type === OrderType.LIMIT &&
        bestSell.price! > order.price!
      ) {
        break;
      }

      this.executeTrade(order, bestSell, trades);
    }
  }

  /* ================= SELL SIDE ================= */

  private matchSell(order: Order, trades: Trade[]) {
    while (order.remainingQty > 0) {
      const bestBuy = this.orderBook.getBestBuy();
      if (!bestBuy) break;

      // LIMIT SELL price check
      if (
        order.type === OrderType.LIMIT &&
        bestBuy.price! < order.price!
      ) {
        break;
      }

      this.executeTrade(bestBuy, order, trades);
    }
  }

  /* ================= CORE EXECUTION ================= */

  private executeTrade(buy: Order, sell: Order, trades: Trade[]) {
    // Resting order determines price (exchange rule)
    const tradePrice = sell.price ?? buy.price!;
    const executedQty = Math.min(
      buy.remainingQty,
      sell.remainingQty
    );

    buy.fill(executedQty);
    sell.fill(executedQty);

    trades.push(
      new Trade({
        tradeId: `T${tradeCounter++}`,
        buyOrderId: buy.orderId,
        sellOrderId: sell.orderId,
        price: tradePrice,
        quantity: executedQty,
        buyerId: buy.ownerId,
        sellerId: sell.ownerId,
      })
    );

    if (sell.isFilled()) {
      this.orderBook.removeOrder(sell);
    }

    if (buy.isFilled()) {
      this.orderBook.removeOrder(buy);
    }
  }

  /* ================= QUERIES ================= */

  getOrderBookSnapshot() {
    return this.orderBook.snapshot();
  }

  getOrderStatus(orderId: string) {
    return this.orderBook.getOrderById(orderId);
  }
}

import { Injectable } from "@nestjs/common";
import { Order } from "../model/Order";
import { OrderSide } from "../model/OrderTypes";
import {
  OrderBookSnapshotDto,
  OrderBookLevelDto,
} from "../api/dto/orderbook-snapshot.dto";

@Injectable()
export class OrderBook {
  private buyBook = new Map<number, Order[]>();
  private sellBook = new Map<number, Order[]>();

  // Sorted price levels
  private buyPrices: number[] = [];   // DESC
  private sellPrices: number[] = [];  // ASC

  // orderId -> Order (O(1) cancel / status)
  private orderIndex = new Map<string, Order>();

  /* ------------ Price Helpers ------------ */

  private binarySearch(
  arr: number[],
  price: number,
  asc: boolean
): number {
  let l = 0, r = arr.length - 1;

  while (l <= r) {
    const m = (l + r) >> 1;
    const mid = arr[m];

    if (mid === undefined) {
      // This never happens logically, but satisfies TS
      break;
    }

    if (mid === price) return m;

    if (asc ? mid < price : mid > price) {
      l = m + 1;
    } else {
      r = m - 1;
    }
  }

  return l; // insertion index
}



  private insertPrice(arr: number[], price: number, asc: boolean) {
    const idx = this.binarySearch(arr, price, asc);
    if (arr[idx] !== price) {
      arr.splice(idx, 0, price);
    }
  }

  private removePrice(arr: number[], price: number) {
    const idx = arr.indexOf(price);
    if (idx !== -1) arr.splice(idx, 1);
  }

  /* ------------ Core API ------------ */

  addOrder(order: Order): void {
    const book = order.side === OrderSide.BUY ? this.buyBook : this.sellBook;
    const prices = order.side === OrderSide.BUY ? this.buyPrices : this.sellPrices;
    const asc = order.side === OrderSide.SELL;

    const price = order.price!;
    if (!book.has(price)) {
      book.set(price, []);
      this.insertPrice(prices, price, asc);
    }

    book.get(price)!.push(order); // FIFO
    this.orderIndex.set(order.orderId, order);
  }

  removeOrder(order: Order): void {
    const book = order.side === OrderSide.BUY ? this.buyBook : this.sellBook;
    const prices = order.side === OrderSide.BUY ? this.buyPrices : this.sellPrices;

    const price = order.price!;
    const orders = book.get(price);
    if (!orders) return;

    const idx = orders.findIndex(o => o.orderId === order.orderId);
    if (idx !== -1) orders.splice(idx, 1);

    if (orders.length === 0) {
      book.delete(price);
      this.removePrice(prices, price);
    }

    this.orderIndex.delete(order.orderId);
  }

  /* ------------ Best Prices ------------ */

  getBestBuy(): Order | undefined {
    const price = this.buyPrices[0];
    return price !== undefined ? this.buyBook.get(price)![0] : undefined;
  }

  getBestSell(): Order | undefined {
    const price = this.sellPrices[0];
    return price !== undefined ? this.sellBook.get(price)![0] : undefined;
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orderIndex.get(orderId);
  }

  /* ------------ Snapshot ------------ */

  snapshot(): OrderBookSnapshotDto {
    const buy: OrderBookLevelDto[] = [];
    const sell: OrderBookLevelDto[] = [];

    for (const price of this.buyPrices) {
      const orders = this.buyBook.get(price)!;
      const totalQty = orders.reduce((s, o) => s + o.remainingQty, 0);
      if (totalQty > 0) buy.push({ price, totalQty });
    }

    for (const price of this.sellPrices) {
      const orders = this.sellBook.get(price)!;
      const totalQty = orders.reduce((s, o) => s + o.remainingQty, 0);
      if (totalQty > 0) sell.push({ price, totalQty });
    }

    return { buy, sell };
  }
}

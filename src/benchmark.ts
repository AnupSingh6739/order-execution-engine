import { Order } from "./model/Order";
import { OrderSide, OrderType } from "./model/OrderTypes";
import { OrderBook } from "./book/OrderBook";
import { MatchingEngine } from "./engine/MatchingEngine";

const book = new OrderBook();
const engine = new MatchingEngine(book);

const TOTAL_ORDERS = 110000;

const start = process.hrtime.bigint();

for (let i = 0; i < TOTAL_ORDERS; i++) {
  const order = new Order({
    orderId: `B${i}`,
    side: OrderSide.BUY,
    type: OrderType.LIMIT,
    price: 100,
    quantity: 1,
    ownerId: "bench"
  });

  engine.processOrder(order);
}

const end = process.hrtime.bigint();
const timeSec = Number(end - start) / 1_000_000_000;

console.log(`Processed ${TOTAL_ORDERS} orders in ${timeSec.toFixed(5)} seconds`);
console.log(`Throughput: ${(TOTAL_ORDERS / timeSec).toFixed(0)} orders/sec`);

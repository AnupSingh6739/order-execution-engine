"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Order_1 = require("./model/Order");
const OrderBook_1 = require("./book/OrderBook");
const MatchingEngine_1 = require("./engine/MatchingEngine");
const OrderTypes_1 = require("./model/OrderTypes");
const orderBook = new OrderBook_1.OrderBook();
const engine = new MatchingEngine_1.MatchingEngine(orderBook);
//Add initial SELL orders
engine.processOrder(new Order_1.Order({
    orderId: "S1",
    side: OrderTypes_1.OrderSide.SELL,
    type: OrderTypes_1.OrderType.LIMIT,
    price: 90,
    quantity: 4,
    ownerId: "seller1"
}));
engine.processOrder(new Order_1.Order({
    orderId: "S2",
    side: OrderTypes_1.OrderSide.SELL,
    type: OrderTypes_1.OrderType.LIMIT,
    price: 95,
    quantity: 5,
    ownerId: "seller2"
}));
// Incoming BUY order
// engine.processOrder(
//   new Order({
//     orderId: "B1",
//     side: OrderSide.BUY,
//     type: OrderType.LIMIT,
//     price: 100,
//     quantity: 5,
//     ownerId: "buyer1"
//   })
// );
// // Incoming BUY order
// engine.processOrder(
//   new Order({
//     orderId: "B2",
//     side: OrderSide.BUY,
//     type: OrderType.LIMIT,
//     price: 98,
//     quantity: 5,
//     ownerId: "buyer2"
//   })
// );
// // Print trades
// console.log("\nTrades Executed:");
// for (const t of trades) {
//   console.log(
//     `Trade ${t.tradeId}: ${t.quantity} units @ ${t.price} between ${t.buyerId} and ${t.sellerId}`
//   );
// }
// // Inspect remaining book state
// console.log("\nRemaining Best Sell:");
// console.log(orderBook.getBestSell());
// console.log("\n--- MARKET BUY TEST ---");
// const marketBuyTrades = engine.processOrder(
//   new Order({
//     orderId: "MB1",
//     side: OrderSide.BUY,
//     type: OrderType.MARKET,
//     quantity: 7,
//     ownerId: "buyer_market"
//   })
// );
// marketBuyTrades.forEach(t =>
//   console.log(`Trade ${t.tradeId}: ${t.quantity} @ ${t.price}`)
// );
// console.log("Remaining best sell:", orderBook.getBestSell());
// console.log("\n--- MARKET SELL TEST ---");
// const marketSellTrades = engine.processOrder(
//   new Order({
//     orderId: "MS1",
//     side: OrderSide.SELL,
//     type: OrderType.MARKET,
//     quantity: 6,
//     ownerId: "seller_market"
//   })
// );
// marketSellTrades.forEach(t =>
//   console.log(`Trade ${t.tradeId}: ${t.quantity} @ ${t.price}`)
// );
// console.log("Remaining best buy:", orderBook.getBestBuy());
console.log("\n--- CANCEL ORDER TEST ---");
const cancelResult = engine.cancelOrder("S2");
console.log("Cancel S2:", cancelResult);
console.log("Best Sell after cancel:", orderBook.getBestSell());
//# sourceMappingURL=index.js.map
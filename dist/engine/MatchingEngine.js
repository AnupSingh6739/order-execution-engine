"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MatchingEngine = void 0;
const Trade_1 = require("../model/Trade");
const OrderBook_1 = require("../book/OrderBook");
const OrderTypes_1 = require("../model/OrderTypes");
const common_1 = require("@nestjs/common");
let tradeCounter = 1;
let MatchingEngine = class MatchingEngine {
    constructor(orderBook) {
        this.orderBook = orderBook;
    }
    processOrder(order) {
        const trades = [];
        if (order.side === OrderTypes_1.OrderSide.BUY) {
            this.matchBuy(order, trades);
        }
        else {
            this.matchSell(order, trades);
        }
        // Only LIMIT orders with remaining quantity go to the book
        if (order.remainingQty > 0 && order.type === OrderTypes_1.OrderType.LIMIT) {
            this.orderBook.addOrder(order);
        }
        return trades;
    }
    cancelOrder(orderId) {
        const order = this.orderBook.getOrderById(orderId);
        if (!order)
            return false;
        if (order.status !== OrderTypes_1.OrderStatus.OPEN)
            return false;
        this.orderBook.removeOrder(order);
        order.cancel();
        return true;
    }
    // ================= BUY SIDE =================
    matchBuy(order, trades) {
        while (order.remainingQty > 0) {
            const bestSell = this.orderBook.getBestSell();
            if (!bestSell)
                break;
            // LIMIT BUY price check
            if (order.type === OrderTypes_1.OrderType.LIMIT &&
                bestSell.price !== undefined &&
                order.price !== undefined &&
                bestSell.price > order.price) {
                break;
            }
            this.executeTrade(order, bestSell, trades);
        }
    }
    // ================= SELL SIDE =================
    matchSell(order, trades) {
        while (order.remainingQty > 0) {
            const bestBuy = this.orderBook.getBestBuy();
            if (!bestBuy)
                break;
            // LIMIT SELL price check
            if (order.type === OrderTypes_1.OrderType.LIMIT &&
                bestBuy.price !== undefined &&
                order.price !== undefined &&
                bestBuy.price < order.price) {
                break;
            }
            this.executeTrade(bestBuy, order, trades);
        }
    }
    // ================= CORE EXECUTION =================
    executeTrade(buy, sell, trades) {
        if (buy.price === undefined && sell.price === undefined) {
            throw new Error("Cannot determine trade price");
        }
        const tradePrice = sell.price !== undefined ? sell.price : buy.price;
        const executedQty = Math.min(buy.remainingQty, sell.remainingQty);
        buy.fill(executedQty);
        sell.fill(executedQty);
        trades.push(new Trade_1.Trade({
            tradeId: `T${tradeCounter++}`,
            buyOrderId: buy.orderId,
            sellOrderId: sell.orderId,
            price: tradePrice,
            quantity: executedQty,
            buyerId: buy.ownerId,
            sellerId: sell.ownerId
        }));
        if (sell.isFilled()) {
            this.orderBook.removeOrder(sell);
        }
        if (buy.isFilled()) {
            this.orderBook.removeOrder(buy);
        }
    }
    getOrderBookSnapshot() {
        return this.orderBook.snapshot();
    }
    getOrderStatus(orderId) {
        return this.orderBook.getOrderById(orderId);
    }
};
exports.MatchingEngine = MatchingEngine;
exports.MatchingEngine = MatchingEngine = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [OrderBook_1.OrderBook])
], MatchingEngine);
//# sourceMappingURL=MatchingEngine.js.map
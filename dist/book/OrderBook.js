"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderBook = void 0;
const OrderTypes_1 = require("../model/OrderTypes");
const common_1 = require("@nestjs/common");
let OrderBook = class OrderBook {
    constructor() {
        this.buyBook = new Map();
        this.sellBook = new Map();
        // Index for fast cancellation
        this.orderIndex = new Map();
    }
    addOrder(order) {
        const book = order.side === OrderTypes_1.OrderSide.BUY ? this.buyBook : this.sellBook;
        const price = order.price;
        if (!book.has(price)) {
            book.set(price, []);
        }
        book.get(price).push(order);
        this.orderIndex.set(order.orderId, order);
    }
    removeOrder(order) {
        const book = order.side === OrderTypes_1.OrderSide.BUY ? this.buyBook : this.sellBook;
        const price = order.price;
        const ordersAtPrice = book.get(price);
        if (!ordersAtPrice)
            return;
        const idx = ordersAtPrice.findIndex(o => o.orderId === order.orderId);
        if (idx !== -1) {
            ordersAtPrice.splice(idx, 1);
        }
        if (ordersAtPrice.length === 0) {
            book.delete(price);
        }
        this.orderIndex.delete(order.orderId);
    }
    getBestBuy() {
        const prices = Array.from(this.buyBook.keys()).sort((a, b) => b - a);
        const bestPrice = prices[0];
        return bestPrice !== undefined ? this.buyBook.get(bestPrice)[0] : undefined;
    }
    getBestSell() {
        const prices = Array.from(this.sellBook.keys()).sort((a, b) => a - b);
        const bestPrice = prices[0];
        return bestPrice !== undefined ? this.sellBook.get(bestPrice)[0] : undefined;
    }
    getOrderById(orderId) {
        return this.orderIndex.get(orderId);
    }
    snapshot() {
        const buy = [];
        const sell = [];
        // BUY side (highest price first)
        for (const [price, orders] of this.buyBook) {
            const totalQty = orders.reduce((sum, o) => sum + o.remainingQty, 0);
            if (totalQty > 0) {
                buy.push({ price, totalQty });
            }
        }
        // SELL side (lowest price first)
        for (const [price, orders] of this.sellBook) {
            const totalQty = orders.reduce((sum, o) => sum + o.remainingQty, 0);
            if (totalQty > 0) {
                sell.push({ price, totalQty });
            }
        }
        return { buy, sell };
    }
};
exports.OrderBook = OrderBook;
exports.OrderBook = OrderBook = __decorate([
    (0, common_1.Injectable)()
], OrderBook);
//# sourceMappingURL=OrderBook.js.map
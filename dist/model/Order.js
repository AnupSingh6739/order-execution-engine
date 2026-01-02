"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const OrderTypes_1 = require("./OrderTypes");
class Order {
    constructor(params) {
        this.orderId = params.orderId;
        this.side = params.side;
        this.type = params.type;
        this.quantity = params.quantity;
        this.ownerId = params.ownerId;
        // 🔒 Domain invariant: LIMIT orders must have price
        if (this.type === OrderTypes_1.OrderType.LIMIT) {
            if (params.price === undefined) {
                throw new Error("LIMIT order must have a price");
            }
            this.price = params.price; // ✅ assign only here
        }
        // 🚫 DO NOTHING for MARKET orders (price remains absent)
        this.remainingQty = params.quantity;
        this.status = OrderTypes_1.OrderStatus.OPEN;
        this.timestamp = Date.now();
    }
    isFilled() {
        return this.remainingQty === 0;
    }
    fill(qty) {
        if (qty > this.remainingQty) {
            throw new Error("Fill quantity exceeds remaining quantity");
        }
        this.remainingQty -= qty;
        if (this.remainingQty === 0) {
            this.status = OrderTypes_1.OrderStatus.FILLED;
        }
    }
    cancel() {
        if (this.status === OrderTypes_1.OrderStatus.FILLED) {
            throw new Error("Cannot cancel a filled order");
        }
        this.status = OrderTypes_1.OrderStatus.CANCELLED;
    }
}
exports.Order = Order;
//# sourceMappingURL=Order.js.map
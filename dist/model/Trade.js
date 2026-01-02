"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trade = void 0;
class Trade {
    constructor(params) {
        this.tradeId = params.tradeId;
        this.buyOrderId = params.buyOrderId;
        this.sellOrderId = params.sellOrderId;
        this.price = params.price;
        this.quantity = params.quantity;
        this.buyerId = params.buyerId;
        this.sellerId = params.sellerId;
        this.timestamp = Date.now();
    }
}
exports.Trade = Trade;
//# sourceMappingURL=Trade.js.map
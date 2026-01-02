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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const MatchingEngine_1 = require("../engine/MatchingEngine");
const Order_1 = require("../model/Order");
const trade_gateway_1 = require("../ws/trade.gateway");
const order_gateway_1 = require("../ws/order.gateway");
let OrderService = class OrderService {
    constructor(engine, tradeGateway, orderGateway) {
        this.engine = engine;
        this.tradeGateway = tradeGateway;
        this.orderGateway = orderGateway;
    }
    placeOrder(dto) {
        const start = process.hrtime.bigint(); // high precision time
        const order = new Order_1.Order({
            orderId: dto.orderId,
            side: dto.side,
            type: dto.type,
            quantity: dto.quantity,
            ownerId: dto.ownerId,
            ...(dto.price !== undefined && { price: dto.price })
        });
        const trades = this.engine.processOrder(order);
        const end = process.hrtime.bigint();
        const latencyMs = Number(end - start) / 1000000;
        console.log(`Order execution latency: ${latencyMs.toFixed(3)} ms`);
        this.tradeGateway.emitTrades(trades);
        this.orderGateway.emitOrderUpdate(order);
        return trades;
    }
    cancelOrder(orderId) {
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
    getOrderStatus(orderId) {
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
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [MatchingEngine_1.MatchingEngine,
        trade_gateway_1.TradeGateway,
        order_gateway_1.OrderGateway])
], OrderService);
//# sourceMappingURL=order.service.js.map
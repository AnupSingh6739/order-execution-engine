"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const order_controller_1 = require("./order.controller");
const order_service_1 = require("./order.service");
const OrderBook_1 = require("../book/OrderBook");
const MatchingEngine_1 = require("../engine/MatchingEngine");
const trade_gateway_1 = require("../ws/trade.gateway");
const order_gateway_1 = require("../ws/order.gateway");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        controllers: [order_controller_1.OrderController],
        providers: [
            order_service_1.OrderService,
            MatchingEngine_1.MatchingEngine,
            OrderBook_1.OrderBook,
            trade_gateway_1.TradeGateway,
            order_gateway_1.OrderGateway
        ]
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
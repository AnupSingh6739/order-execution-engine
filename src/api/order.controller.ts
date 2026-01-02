import { Controller, Post, Body, Delete, Param, Get } from "@nestjs/common";
import { OrderService } from "./order.service";
import { CreateOrderDto } from "./dto/create-order.dto";

@Controller("orders")
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  placeOrder(@Body() dto: CreateOrderDto) {
    return this.orderService.placeOrder(dto);
  }

  @Delete(":orderId")
  cancel(@Param("orderId") orderId: string) {
    return { success: this.orderService.cancelOrder(orderId) };
  }

   @Get("orderbook")
   getSnapshot() {
  return this.orderService.getOrderBookSnapshot();
}

@Get(":orderId")
getOrder(@Param("orderId") orderId: string) {
  const result = this.orderService.getOrderStatus(orderId);
  if (!result) {
    return { error: "Order not found" };
  }
  return result;
}


}

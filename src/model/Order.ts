import { OrderSide, OrderType, OrderStatus } from "./OrderTypes";

export interface OrderParams {
  orderId: string;
  side: OrderSide;
  type: OrderType;
  price?: number;     // optional
  quantity: number;
  ownerId: string;
}

export class Order {
  public readonly orderId: string;
  public readonly side: OrderSide;
  public readonly type: OrderType;
  public readonly price?: number;   // optional, not number | undefined
  public readonly quantity: number;
  public remainingQty: number;
  public status: OrderStatus;
  public readonly timestamp: number;
  public readonly ownerId: string;

  constructor(params: OrderParams) {
    this.orderId = params.orderId;
    this.side = params.side;
    this.type = params.type;
    this.quantity = params.quantity;
    this.ownerId = params.ownerId;

    // 🔒 Domain invariant: LIMIT orders must have price
    if (this.type === OrderType.LIMIT) {
      if (params.price === undefined) {
        throw new Error("LIMIT order must have a price");
      }
      this.price = params.price;   // ✅ assign only here
    }
    // 🚫 DO NOTHING for MARKET orders (price remains absent)

    this.remainingQty = params.quantity;
    this.status = OrderStatus.OPEN;
    this.timestamp = Date.now();
  }

  isFilled(): boolean {
    return this.remainingQty === 0;
  }

  fill(qty: number) {
    if (qty > this.remainingQty) {
      throw new Error("Fill quantity exceeds remaining quantity");
    }
    this.remainingQty -= qty;
    if (this.remainingQty === 0) {
      this.status = OrderStatus.FILLED;
    }
  }

  cancel() {
    if (this.status === OrderStatus.FILLED) {
      throw new Error("Cannot cancel a filled order");
    }
    this.status = OrderStatus.CANCELLED;
  }
}

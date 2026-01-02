export class Trade {
  public readonly tradeId: string;
  public readonly buyOrderId: string;
  public readonly sellOrderId: string;
  public readonly price: number;
  public readonly quantity: number;
  public readonly buyerId: string;
  public readonly sellerId: string;
  public readonly timestamp: number;

  constructor(params: {
    tradeId: string;
    buyOrderId: string;
    sellOrderId: string;
    price: number;
    quantity: number;
    buyerId: string;
    sellerId: string;
  }) {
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

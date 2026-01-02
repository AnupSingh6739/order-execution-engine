export class TradeEventDto {
  tradeId!: string;
  price!: number;
  quantity!: number;
  buyOrderId!: string;
  sellOrderId!: string;
  buyerId!: string;
  sellerId!: string;
  timestamp!: number;
}

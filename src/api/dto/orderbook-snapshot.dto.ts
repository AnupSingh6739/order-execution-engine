export class OrderBookLevelDto {
  price!: number;
  totalQty!: number;
}

export class OrderBookSnapshotDto {
  buy!: OrderBookLevelDto[];
  sell!: OrderBookLevelDto[];
}

export declare class Trade {
    readonly tradeId: string;
    readonly buyOrderId: string;
    readonly sellOrderId: string;
    readonly price: number;
    readonly quantity: number;
    readonly buyerId: string;
    readonly sellerId: string;
    readonly timestamp: number;
    constructor(params: {
        tradeId: string;
        buyOrderId: string;
        sellOrderId: string;
        price: number;
        quantity: number;
        buyerId: string;
        sellerId: string;
    });
}
//# sourceMappingURL=Trade.d.ts.map
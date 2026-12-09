export type Asset = {
        mint: string;
        name?: string;
        symbol?: string;
        image?: string | null;
        amount: number;
        price?: number | null;
        totalValue: number | null;
        currency: "USD";
}


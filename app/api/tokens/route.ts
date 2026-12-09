import { Currency } from "lucide-react";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try{
    // Steg 2: Läs ut address och network från URL:en
    const url = new URL(request.url);
    const address = url.searchParams.get("address");
    const network = url.searchParams.get("network");

    // Steg 3: Läs API-nyckeln från miljövariabler
    const apiKey = process.env.HELIUS_API_KEY;

    // Steg 4: Kontrollera input och avbryt tidigt om något saknas
    if (!address) {
        return NextResponse.json( { error: "address missing" }, { status: 400 })
    }

    // Nästa: steg 5, välj URL beroende på nätverk
   const rpcUrl = network === "Mainnet"
   ? `https://mainnet.helius-rpc.com/?api-key=${apiKey}`
   : `https://devnet.helius-rpc.com/?api-key=${apiKey}`;

    const response = await fetch(rpcUrl, {
        headers: {"Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({
            jsonrpc: "2.0",
            id: "tokens",
            method: "getAssetsByOwner",
            params: {
                ownerAddress: address,
                page: 1,
                limit: 100,
                displayOptions: {
                    showNativeBalance: true,
                    showFungible: true,
                },
            },
        })
    })

    if (!response.ok) {
        throw new Error(`Helius error ${response.status}`)
    }

    const data = await response.json();

    const native = data.result.nativeBalance;
    const solAmount = native ? native.lamports / 1_000_000_000 : 0;
    const solPrice = native?.price_per_sol ?? null;

    const sol = {
        mint: "So11111111111111111111111111111111111111112",
        name: "Solana",
        symbol: "SOL",
        amount: data.result.nativeBalance.lamports / 1_000_000_000,
        price:  data.result.nativeBalance.price_per_sol ?? null,
        totalValue: solPrice != null ? solAmount * solPrice : null, //total value of token (token x amount)
        currency: solPrice != null ? "USDC" : null,
    }

    const tokens = data.result.items
    .filter((item: any) => item.interface === "FungibleToken" || item.interface === "FungibleAsset")
    .map((item: any) => {
        const info = item.token_info;
        const amount = info ? info.balance / 10 ** info.decimals : 0;
        const price = info?.price_info?.price_per_token ?? null

        return {
        mint: item.id,
        name: item.content?.metadata?.name,
        symbol: item.content?.metadata?.symbol ?? info?.symbol,
        amount,
        price,
        totalValue: price != null ? amount * price : null, //total value of token (token x amount)
        currency: info?.price_Info?.currency ?? null,
    }})

    const assets = [sol, ...tokens];

    console.log("API tokens:", tokens)

    return NextResponse.json(assets);
    } catch (err) {
        console.error("API /tokens error:", err);
        return NextResponse.json(
            { error: err instanceof Error ? err.message : "Unknown error"},
            { status : 500 });
    }
}
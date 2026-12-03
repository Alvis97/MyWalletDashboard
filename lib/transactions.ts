import { ParsedTransactionWithMeta, PublicKey, TransactionResponse } from "@solana/web3.js";

export function getTxInfo(tx: ParsedTransactionWithMeta, publicKey: PublicKey){
    const me = publicKey.toBase58();

    let counterpart: string | null = null;

    for (const ix of tx.transaction.message.instructions) {
        if ("parsed" in ix && ix.program === "system" && ix.parsed.type === "transfer") {
            const { source, destination } = ix.parsed.info;
            if (source === me) counterpart = destination;
            if (destination === me) counterpart = source;
        }
    }

    const accountKeys = tx.transaction.message.accountKeys.map(k => k.toString());
    const walletIndex=accountKeys.indexOf(publicKey.toString());
    const preBal = walletIndex >= 0 ? tx.meta?.preBalances[walletIndex] ?? 0 : 0;
    const postBal = walletIndex >= 0 ? tx.meta?.postBalances[walletIndex] ?? 0 : 0;
    const diffBal = (postBal - preBal) / 1_000_000_000;
    const accountKeys = tx.transaction.message.accountKeys.map(k => k.pubkey.toString());

    const failed =!!tx.meta?.err;

    return {
        type: diffBal > 0 ? "Deposit" : "Withdraw",
        amount: Math.abs(diffBal).toFixed(4),
        counterpart,
        status: failed ? "Failed" : "Completed",
    }
}
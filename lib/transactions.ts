import { ParsedTransactionWithMeta, PublicKey, Transaction, TransactionResponse } from "@solana/web3.js";

export function getTxInfo(tx: ParsedTransactionWithMeta, publicKey: PublicKey){
    const myAddress = publicKey.toBase58();

    let otherAddress: string | null = null;

    // Find the other part: If i send it -> then he is reciver, if I receive it -> he is sender 
    // "parsed only excist in SOL-tranfers"
    for (const instruction of tx.transaction.message.instructions) {
        if ("parsed" in instruction && instruction.program === "system" && instruction.parsed.type === "transfer") {
            const { source, destination } = instruction.parsed.info;
            if (source === myAddress) otherAddress = destination;
            if (destination === myAddress) otherAddress = source;
        }
    }

    const accountKeys = tx.transaction.message.accountKeys.map(k => k.pubkey.toString());
    const walletIndex = accountKeys.indexOf(publicKey.toString());

    const balanceBefore = walletIndex >= 0 ? tx.meta?.preBalances[walletIndex] ?? 0 : 0;
    const balanceAfter = walletIndex >= 0 ? tx.meta?.postBalances[walletIndex] ?? 0 : 0;
    const balanceDifference = (balanceAfter - balanceBefore) / 1_000_000_000;

    const failed =!!tx.meta?.err;

    //In SOL
    const transactionFee = (tx.meta?.fee ?? 0) / 1_000_000_000;

    return {
        type: balanceDifference > 0 ? "Deposit" : "Withdraw",
        amount: Math.abs(balanceDifference).toFixed(4),
        otherAddress,
        status: failed ? "Failed" : "Completed",
        transactionFee
    }
}


export function filterTransactions(tx: ParsedTransactionWithMeta, publicKey: PublicKey, filterTsx: string) {
    if(!publicKey) return;

    if(filterTsx === "Failed") {
        return true;
    }

    const { type, status } = getTxInfo(tx, publicKey);

    if (filterTsx === "failed") {
        return status === "Failed";
    }
    if (filterTsx === "received") {
        return type === "Deposit";
    }
    if (filterTsx === "sent") {
        return type === "Withdraw" && status === "Completed";
    }

    return true;

}
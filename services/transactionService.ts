import { getConnection } from "@/lib/solana";
import { ParsedTransactionWithMeta, PublicKey, TransactionResponse } from "@solana/web3.js";

export async function fetchTransaction(publicKey: PublicKey, network: string) {
   const connection = getConnection(network);
   const signatures = await connection.getSignaturesForAddress(publicKey, { limit: 5 })

   const txs = await connection.getParsedTransactions(
        signatures.map(sig => sig.signature), 
        {maxSupportedTransactionVersion: 0}
    );

return txs
.filter((tx): tx is ParsedTransactionWithMeta => tx !== null)
.filter(tx => {
    const accountKeys = tx.transaction.message.accountKeys.map(k => k.pubkey.toString());
    const walletIndex = accountKeys.indexOf(publicKey.toString());
    if (walletIndex === -1) return false;
    const preBal = tx.meta?.preBalances[walletIndex] ?? 0;
    const postBal = tx.meta?.postBalances[walletIndex] ?? 0;
    return postBal - preBal !== 0;
})   
}
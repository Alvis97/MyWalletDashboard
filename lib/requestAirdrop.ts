import { WalletContextState } from "@solana/wallet-adapter-react"
import { clusterApiUrl, Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"

export async function requestAirdrop(publicKey: PublicKey, network: string) {
 if (network !== "Devnet") throw new Error("Airdrop is only available on devnet");

 const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

 const airdropReq = await connection.requestAirdrop(publicKey, 1 * LAMPORTS_PER_SOL);

 const latest = await connection.getLatestBlockhash();
 await connection.confirmTransaction({ signature: airdropReq, ...latest });

 return airdropReq;
}
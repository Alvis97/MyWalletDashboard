import { Connection } from "@solana/web3.js";

const connections: Record<string, Connection> = {};

export function getConnection(network: string) {
    if (!connections[network]) {
    connections[network] = network === "Mainnet"
    ? new Connection(process.env.NEXT_PUBLIC_HELIUS_RPC_URL!)
    : new Connection(process.env.NEXT_PUBLIC_HELIUS_DEVNET_RPC_URL!);
    }

    return connections[network];
} 

export function getSolscan(signature: string, network: string) {
    const cluster = network === "Mainnet" ? "" : "?cluster=devnet";
    return `https://explorer.solana.com/tx/${signature}${cluster}`;
}
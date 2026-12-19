import { Asset } from "@/lib/types";

//Fetch token transactions history
export async function fetchTransaction(walletAddress: string) {
  const apiKey = process.env.HELIUS_API_KEY;
  
  const response = await fetch(
    `https://api.helius.xyz/v0/addresses/${walletAddress}/transactions?api-key=${apiKey}`
  );
  
  const data = await response.json();
  return data;
};


// fetch tokens that i own
export async function fetchTokens(address: string, network: string): Promise<Asset[]> {
  const response = await fetch(
    `/api/tokens?address=${address}&network=${network}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch tokens: ${response.status}`)
  }
  
  return response.json();
};

//Jupiter fetch token price
export async function fetchTokenPrice(mintAddress: string) {
  const response = await fetch(`/api/price?mint=${mintAddress}`);
  const data = await response.json();
  return data[mintAddress];
};


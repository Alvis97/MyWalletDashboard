import { createNft, mplTokenMetadata } from "@metaplex-foundation/mpl-token-metadata";
import { generateSigner, percentAmount } from "@metaplex-foundation/umi";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import { WalletContextState } from "@solana/wallet-adapter-react";

export async function mintTestNft(wallet: WalletContextState, network: string) {

    if (network !== "Devnet") throw new Error("Minting is only avalible on devnet");

    const umi = createUmi("https://api.devnet.solana.com")
     .use(mplTokenMetadata())
     .use(walletAdapterIdentity(wallet));


    const mint = generateSigner(umi);

    await createNft(umi, {
        mint,
        name: "Test NFT",
        uri: "https://din-app.vercel.app/test-nft/metadata.json",
        sellerFeeBasisPoints: percentAmount(0),
    }).sendAndConfirm(umi);

    return mint.publicKey.toString();

}
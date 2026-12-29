import { mintTestNft } from '@/lib/mintTestNft';
import { useWallet, WalletContextState } from '@solana/wallet-adapter-react';
import React, { useEffect, useState } from 'react'
import { BsStars } from 'react-icons/bs'
import { useNetwork } from './networkContext';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import { TiTick } from 'react-icons/ti';
import { MdErrorOutline } from 'react-icons/md';

function TestNft() {
    const [status, setStatus] = useState<"idle" | "minting" | "success" | "error">("idle");
    const wallet = useWallet();
    const { selectedNetwork } = useNetwork();

    useEffect(() => {
        if (status !== "success" && status !== "error") return;

        const timer = setTimeout(() => setStatus("idle"), 3000);
        return () => clearTimeout(timer);
    }, [status])

    async function handleMint() {
        if (!wallet.publicKey) return;
        setStatus("minting");

        try{
          const data = await mintTestNft(wallet, selectedNetwork);

          setStatus("success");
        } catch(err) {
            setStatus("error")
            console.error("Error minting test NFT", err);
        } 
    }

    const states = {
        idle: { text: "Mint a test NFT", icon: <BsStars className='fill-[var(--purple)] h-8 w-8 mb-2'/>, className: "border-[var(--purple)]"},
        minting: { text: "Confirm test mint in wallet", icon: <AiOutlineLoading3Quarters className='fill-[var(--purple)] h-8 w-8 mb-2 animate-spin'/>, className: "opacity-50"},
        success: { text: "Your test NFT was minted", icon: <TiTick className='fill-[var(--purple)] h-8 w-8 mb-2'/>, className: ""},
        error: { text: "Something went wrong, try again", icon: <MdErrorOutline className='fill-[var(--purple)] h-8 w-8 mb-2'/> , className: "border-red"},
    }

    const current = states[status];
    
  return (
    <button 
        onClick={handleMint}
        disabled={status === "minting"}
        className={`${current.className} flex flex-col items-center border-1 border-dashed border-[var(--purple)] cursor-pointer rounded-xl w-[90%] mx-auto p-4 mb-2`}
        >

        <span>{current.icon}</span>   
        <p className='font-bold'>{current.text}</p> 
        {status === "idle" && <p className='text-xs opacity-50'>Free on devnet</p>}
    </button>
  )
}

export default TestNft
import { useWallet } from '@solana/wallet-adapter-react';
import React, { useEffect, useState } from 'react'
import { MdArrowOutward, MdOutlineWaterDrop } from 'react-icons/md'
import { useNetwork } from './networkContext';
import { requestAirdrop } from '@/lib/requestAirdrop';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

function Airdrop() {
    const { publicKey } = useWallet();
    const address = publicKey?.toBase58();
    const [ copied, setCopied ] = useState(false);

    useEffect(() => {
         if (!copied) return;

         const timer = setTimeout(() => setCopied(false), 3000);
         return () => clearTimeout(timer);
    }, [copied])

    async function handleAirdrop(){
       if (!address) return;

       await navigator.clipboard.writeText(address);
       setCopied(true);
       window.open("https://faucet.solana.com", "_blank", "noopener,noreferrer");
    }

  return (
    <div className='relative'>
    <button
    onClick={handleAirdrop}
    className='flex flex-col justify-between items-center gap-2 '
    title="Copies your address and opens Solana's faucet"
    >
        <span className="flex items-center justify-center p-3 border border-[var(--purple)] rounded-xl hover:bg-[var(--purple)]/20">
            <MdOutlineWaterDrop className='h-6 w-6 fill-[var(--purple)]'/>
        </span>
        <p className='flex items-center'>Airdrop <MdArrowOutward className='h-4 w-4'/></p>
    </button>
    </div>
  )
}

export default Airdrop
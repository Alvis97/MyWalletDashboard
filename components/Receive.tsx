import { useWallet } from '@solana/wallet-adapter-react'
import React, { useEffect, useState } from 'react'
import { MdCallReceived } from 'react-icons/md';

function Receive() {
    const { publicKey } = useWallet();
    const address = publicKey?.toBase58();
    const [ copied, setCopied ] = useState(false);

    useEffect(() => {
        if (!copied) return;

        const timer = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timer);

    }, [copied])

    async function copieAdress() {
        if (!address) return;

        await navigator.clipboard.writeText(address);
        setCopied(true);
    }

  return (
    <div className='relative'>
    <button
        onClick={copieAdress}
        className='flex flex-col justify-between items-center gap-2'>
        <span className="flex items-center justify-center p-3 border border-[var(--purple)] rounded-xl hover:bg-[var(--purple)]/20">
            <MdCallReceived className="h-6 w-6 fill-[var(--purple)]" />
        </span>
        Receive
    </button>
    {copied && <p className='text-xs opacity-60 absolute p-2 rounded-xl border bg-[var(--background)] top-[-15] left-[-35]'>Copied</p>}
    </div>

  )
}

export default Receive
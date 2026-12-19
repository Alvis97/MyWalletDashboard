"use client"

import React, { useEffect, useState } from 'react'
import TransactionHistory from './TransactionHistory'
import { useNetwork } from './networkContext'
import { useWallet } from '@solana/wallet-adapter-react';
import { fetchTransaction } from '@/services/transactionService';
import { ParsedTransactionWithMeta } from '@solana/web3.js';

function Activity() {
    const { selectedNetwork } = useNetwork();
    const { publicKey } = useWallet(); 
    const [ activeBtn, setActiveBtn ] = useState("all");
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState(false);
    const [ transaction, setTransactions ] = useState<ParsedTransactionWithMeta[]>([])

    useEffect(() => {
        if (!publicKey) return

        setTransactions([]);
        setLoading(true);
        setError(false);

        const load = async () => {
            try{
                const tsx = await fetchTransaction(publicKey, selectedNetwork);
                setTransactions(tsx);
            } catch(err){
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [selectedNetwork, publicKey])

    if (error) {
        return <p>Something went wrong</p>
    }

  return (
    <div className='flex flex-col h-full min-h-0 gap-5 p-3 md:p-5'>
        <div className='w-full text-left'>
        <h1>Activity</h1>
        <p className='text-[var(--foreground)]/60'>{transaction.length} transactions</p>
        </div>

        <div className='flex w-full justify-evenly'>
            <button onClick={() => setActiveBtn("all")} className={`${activeBtn === "all" ? "bg-[var(--purple)]/60" : "bg-[#1e1e1e]"} btn-square`}>All</button>
            <button onClick={() => setActiveBtn("sent")} className={`${activeBtn === "sent" ? "bg-[var(--purple)]/60" : "bg-[#1e1e1e]"} btn-square`}>Sent</button>
            <button onClick={() => setActiveBtn("received")} className={`${activeBtn === "received" ? "bg-[var(--purple)]/60" : "bg-[#1e1e1e]"} btn-square`}>Received</button>
            <button onClick={() => setActiveBtn("failed")} className={`${activeBtn === "failed" ? "bg-[var(--purple)]/60" : "bg-[#1e1e1e]"} btn-square`}>Failed</button>
        </div>

        <div className='glass-card p-2 pb-7 pt-3 flex flex-col flex-1 min-h-0 md:p-5'>
           <div className='flex-1 min-h-0 overflow-y-auto'>

            <TransactionHistory 
            filterTsx={activeBtn}
            />
           </div>
        </div>

    </div>
  )
}

export default Activity
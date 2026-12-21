"use client"

import React, { SetStateAction, useEffect, useState } from 'react'
import TransactionHistory from './TransactionHistory'
import { useNetwork } from './networkContext'
import { useWallet } from '@solana/wallet-adapter-react';
import { fetchTransaction } from '@/services/transactionService';
import { ParsedTransactionWithMeta } from '@solana/web3.js';

function Activity() {
    const [ activeBtn, setActiveBtn ] = useState("all");
    const [ tsxCount, setTsxCount ] = useState(0);

  return (
    <div className='flex flex-col h-full min-h-0 gap-5 p-3 md:p-5'>
        <div className='w-full text-left'>
        <h1>Activity</h1>
        <p className='text-[var(--foreground)]/60'>{tsxCount} transactions</p>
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
            setTotalTsx={setTsxCount}
            />
           </div>
        </div>

    </div>
  )
}

export default Activity
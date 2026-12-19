"use client"

import { useWallet } from '@solana/wallet-adapter-react'
import { ParsedTransactionWithMeta } from '@solana/web3.js';
import React, { useEffect, useState } from 'react'
import { useNetwork } from './networkContext';
import { fetchTransaction } from '@/services/transactionService';
import { getDateLabel, shortenAddress } from '@/lib/format';
import { getTxInfo } from '@/lib/transactions';
import { IoIosArrowDropdown, IoMdCopy } from "react-icons/io";
import { LuArrowDownLeft, LuArrowUpRight } from 'react-icons/lu';
import { MdOpenInNew } from 'react-icons/md';
import { getSolscan } from '@/lib/solana';
import { copyText } from '@/lib/clipboard';

type transactionFilter = {
   filterTsx: string;
}

function TransactionHistory({ filterTsx }: transactionFilter) {

const {publicKey} = useWallet();
const { selectedNetwork } = useNetwork();
const [transactions, setTransactions] = useState<ParsedTransactionWithMeta[]>([]);
const [ error, setError ] = useState(false);
const [ loading, setLoading] = useState(true);
const [ openTx, setOpenTx ] = useState<string | null>(null);
const [ copiedTx, setCopiedTx ] = useState<string | null>(null);

function handleFilter(tx: ParsedTransactionWithMeta) {
  if (!publicKey) return false;

  if (filterTsx === "all") {
     return true;
  }

  const { type, status } = getTxInfo(tx, publicKey);

  if (filterTsx === "failed") {
     return status === "Failed";
  } 
  if (filterTsx === "received") {
      //TODO: Add airdrop
      return type === "Deposit";
  } 
  if (filterTsx === "sent") {
      return type === "Withdraw" && status === "Completed";
  }
  return true;
}

const handleCopy = async (signature: string) => {
    await copyText(signature);
    setCopiedTx(signature);
    setTimeout(() => setCopiedTx(null), 2000);
}

useEffect(() => {
   if (!publicKey) return

   setTransactions([]);
   setLoading(true);
   setError(false);

   const load = async () => {
    try {
      const txs = await fetchTransaction(publicKey, selectedNetwork);
      setTransactions(txs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
   }

   load();
}, [publicKey, selectedNetwork])

if (!publicKey) return null;

if (error) {
  return <p className='w-full p-2 flex item-left text-[var(--foreground)]/40'>Something went wrong</p>
}

if (loading) {
  return (
          <ul>
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className='card-inside flex justify-between p-2.5 my-1 md:p-3'>
            {Array.from({ length: 4 }).map((_, j) => (
              <div key={j} className='animate-pulse bg-neutral-300 rounded h-3 w-[50px] dark:bg-[#474745]' />
            ))}
          </li>
        ))}
      </ul>
    );
}

const filterd = transactions.filter(tx => handleFilter(tx));   
const dates = [... new Set(filterd.map(tx => getDateLabel(tx.blockTime)))];

if (filterd.length === 0) {
  return <p className='w-full p-2 flex item-left text-[var(--foreground)]/40'>No transactions</p>
}

return (
  <div>
    {dates.map(date => (
      <section key={date} className='flex flex-col items-start pt-3'>
       <h3 className='opacity-50'>{date}</h3>
       <div className='w-full'>
        {filterd
        .filter(tx => getDateLabel(tx.blockTime) === date)
    
        .map(tx => {
          const signature = tx.transaction.signatures[0];
          const croppedSignature = signature.slice(0, 4) + "..." +  signature.slice(-4);
          const {type, amount, otherAddress, status, transactionFee} = getTxInfo(tx, publicKey);
          const isOpen = openTx === signature;
          return(
            <div key={signature} className={`transaction-card px-2 py-2 my-2 rounded-2xl transition-all duration-100`}>
              <div className='flex justify-between items-center w-full'>
                <div className='flex items-center'>
                  <span className='flex items-center justify-center h-10 w-10'>{type === "Withdraw" ? <LuArrowUpRight/> : <LuArrowDownLeft/>}</span>
                  <span className='bg-transparent text-left'>
                    <p className='text-xs font-bold'>{type}</p>
                    <p className='text-xs opacity-50'>{otherAddress ? shortenAddress(otherAddress) : "Program interaction"}</p>
                  </span>
                </div>

                <div className='flex gap-2'>
                  <p>{amount}</p>
                  <button 
                  onClick={() => setOpenTx(isOpen ? null : signature)}
                  >
                    <IoIosArrowDropdown className={`h-5 w-5 fill-[var] transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0" }`}/>
                  </button>
                </div>
              </div>

              {/* //Slidedown info part */}
                <div 
                className={`grid transition-all duration-300 
                  ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}
                  `}>
                    <div className='overflow-hidden flex flex-col gap-1'>
                      <div className='flex justify-between items-center pt-2'>
                        <p className='text-xs font-medium opacity-50'>Signature</p>
                        <button 
                        onClick={() => handleCopy(signature)}
                         className='flex text-xs font-medium hover:cursor-pointer'
                         >{copiedTx === signature ? "Copied" : croppedSignature}
                         <IoMdCopy />
                         </button>
                      </div>

                      <div className='flex justify-between items-center'>
                        <p className='text-xs font-medium opacity-50'>NetworkFee</p>
                        <p className='font-medium text-xs'>{transactionFee}</p>
                      </div>

                      <div className='flex justify-between'>
                        <p className='text-xs font-medium opacity-50'>Status</p>
                        <p className={`font-medium text-xs ${status === "Completed" ? "text-green-500" : "text-red-400"}`}>{status}</p>
                      </div>
                      
                      <div className='flex justify-between'>
                        <p className='text-xs font-medium opacity-50'>Solscan</p>
                        <a className='flex text-xs font-medium' 
                        href={getSolscan(signature, selectedNetwork)}
                        >Open
                        <MdOpenInNew />
                        </a>
                      </div>
                    </div>
                 </div>
            </div>
          )
        })
        }
       </div>
      </section>
    ))}
  </div>
);
}

      
      

export default TransactionHistory
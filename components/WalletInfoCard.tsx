"use client"

import { fetchPrices } from '@/services/priceService';
import { fetchTokens } from '@/services/tokenService';
import { useWallet } from '@solana/wallet-adapter-react';
import React, { useEffect, useState } from 'react';
import TransactionHistory from './TransactionHistory';
import { useNetwork } from './networkContext';
import { LuSend } from 'react-icons/lu';
import { MdCallReceived, MdOutlineWaterDrop } from 'react-icons/md';
import { Asset } from '@/lib/types';
import { getChange, getTotal, addPrices } from '@/lib/portfolio';

function WalletInfoCard() {

    const { publicKey } = useWallet();
    const { selectedNetwork } = useNetwork()
    const [assets, setAssets] = useState<Asset[]>([]);
    const [prices, setPrices] = useState({});
    const [loading, setLoading] = useState(true);
    const [ error, setError ] = useState(false);



    const address = publicKey?.toBase58();

    useEffect(() => {

        if (!address) return;

        //ignore flagga?
        let ignore = false;

        const load = async () => {
            try{
              setLoading(true);
              setError(false);

              //hämta tokens
               const assetsData = await fetchTokens(address, selectedNetwork);

              //Plocka ut alla mint-addresser
                const mints = assetsData.map(asset => asset.mint);

                console.log("assetsData:", assetsData);

              //Hämta priser för dom
                const priceData = await fetchPrices(mints);

              //spara men bara om priset är gammalt
              if (!ignore) {
                setAssets(assetsData);
                setPrices(priceData);
              }
            } catch(err) {
                console.error(err);
               if (!ignore) setError(true);
            } finally {
               if (!ignore) setLoading(false);
            }
            
        }

        load();

        return () => {
            ignore = true;
        };
    },[address, selectedNetwork])

    const withPrices = addPrices(assets, prices);
    const total = getTotal(withPrices);
    const change = getChange(withPrices);

  return (
    <div className='h-full'>
    <div className='w-[90%] h-full flex flex-col justify-between gap-5 mx-auto sm:w-[80%] md:w-[70%] 2xl:w-[60%]'>

        <div className='w-[95%] mx-auto flex flex-col pt-[10%]  md:pt-[5%] sm:flex-row justify-between gap-5 text-start'>
            <div>
            <p className='opacity-50'>Total balance:</p>
       
                { error ? (
                    <p>---</p>
                ) : loading ? (
                    <>
                    <div className='animate-pulse bg-neutral-300 rounded-lg h-7 mt-1 w-[150px] mb-2 dark:bg-neutral-700'/>
                    <div className='animate-pulse bg-neutral-300 rounded-lg h-4 w-[100px] dark:bg-neutral-700'/>
                    </>
                )  : total === 0 ? (
                    <p className=''>Your wallet is empty</p>
                ) : (
                    <>
                    <h1>${total.toFixed(2)}</h1>
                    <div className='flex gap-3 items-center'>
                        {/* Total balance */}
                        <p className='opacity-50'>$ {change.usd.toFixed(2)} </p>
                        {/* changes in usdc, and procent */}
                        <span>
                            <p className={change.percent > 0 ? "text-green-400" : "text-red-500"}>
                            {change.percent > 0 ? "+" : ""}
                            {change.percent.toFixed(2)}%
                            </p>
                        </span>
                    </div>   
                </>
                )}
            </div>

            <div className='flex justify-between md:gap-4 xl:gap-7'>
                <div className='flex flex-col items-center justify-between gap-2'>
                    <button className='btn-square bg-[var(--purple)]'><LuSend className='h-5 w-5'/></button>
                    <p>Send</p>
                </div>

                <div className='flex flex-col items-center justify-between gap-2'>
                    <button className='btn-square '><MdCallReceived className='h-5 w-5 fill-[var(--purple)]'/></button>
                    <p>Receive</p>
                </div>

                <div className='flex flex-col items-center justify-between gap-2'>
                    <button className='btn-square'><MdOutlineWaterDrop className='h-5 w-5 fill-[var(--purple)]'/></button>
                    <p>Airdrop</p>
                </div> 
            </div>
        </div>

        <div className='glass-card p-2 pb-7 pt-3 flex flex-col flex-1 min-h-0 md:p-5'>
            <div className='flex justify-between'>
                <p className='text-sm'>Transactions:</p>
                <a className='text-sm' href="">View all</a>
            </div>
           <div className='flex-1 min-h-0 overflow-y-auto'>
            <TransactionHistory/>
           </div>
        </div>

        </div>
    </div>
  )
}

export default WalletInfoCard
"use client";

import { Image, Coins, Ticket, Wallet } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import WalletInfoCard from './WalletInfoCard';
import TokenCard from './TokenCard';
import NFTcard from './NFTcard';
import { useWallet } from '@solana/wallet-adapter-react';
import Activity from './Activity';

function Carusell() {
const [currentCard, setCurrentCard] = useState<"Home" | "Tokens" | "Activity" | "NFT">("Home");
const scrollRef = useRef<HTMLDivElement>(null);
const { publicKey } = useWallet();

const cardOrder: ("Home" | "Tokens" | "Activity" | "NFT")[] = ["Home", "Tokens", "Activity", "NFT"];

useEffect(() => {
const container = scrollRef.current;
if (container) {
    const index = cardOrder.indexOf(currentCard);
    const cardWidth = container.scrollWidth / cardOrder.length;
    container.scrollTo({ left: index * cardWidth, behavior: "smooth"});
}
}, [currentCard]);

if (!publicKey) {
  return(
    <div className='flex flex-col items-center justify-center h-full gap-4'>
      <p className='text-gray-400'>Connect your wallet to get started</p>
    </div>
  )
}

  return (
    <div
    className="flex flex-col w-full h-full"
    >
        <div 
        ref={scrollRef}
        className='flex
        flex-1
        overflow-x-auto
        overflow-y-hidden
        scroll-smooth
        snap-x snap-mandatory
        p-4
        pt-5
        pb-3
        gap-9
        md:p-10
        md:pt-5
        md:gap-16'
        >

            <div
            className='
            flex flex-col flex-1 min-w-full h-full p-0 text-center
            md:p-4
            '>
              <WalletInfoCard/>
            </div>

            <div
            className='
            min-w-full h-full  p-0 text-center
            md:p-4
            '>
              <TokenCard/>
            </div>

            <div
            className='min-w-full h-full p-0 text-center'>
              <Activity/>
            </div>

            <div
            className='
            min-w-full h-full p-0 text-center
            md:p-4
            '>
              <NFTcard/>
            </div>

        </div>
        
        <div
        className='glass-card gap-3 mx-auto flex justify-between items-center p-3
        md:mb-6 md:p-4 md:w-[200px]'>
            <button 
            onClick={() => setCurrentCard("Home")}
            className={`btn-square h-12 w-12 p-2  transition duration-200' ${ currentCard === "Home" ? "opacity-100" : "opacity-40" }`}
            >
              <Wallet/>
            </button>
            <button 
            onClick={() => setCurrentCard("Tokens")}
            className={`btn-square h-12 w-12 transition duration-200' ${ currentCard === "Tokens" ? "opacity-100" : "opacity-40" }`}
            >
              <Coins/>
            </button>
            <button 
            onClick={() => setCurrentCard("Activity")}
            className={`btn-square h-12 w-12 transition duration-200' ${ currentCard === "Activity" ? "opacity-100" : "opacity-40" }`}
            >
              <Image/>
            </button>
                    <button 
            onClick={() => setCurrentCard("NFT")}
            className={`btn-square h-12 w-12 transition-all duration-200' ${ currentCard === "NFT" ? "opacity-100" : "opacity-40" }`}
            >
              <Image/>
            </button>
        </div>

    </div>
  )
}

export default Carusell
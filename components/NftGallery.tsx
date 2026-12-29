"use client"

import React, { useEffect, useState } from 'react'
import { fetchNFTs } from '../services/nftService'
import ImageWithSkeleton from './ImageWithSkeleton';
import { PublicKey } from '@solana/web3.js';
import { useWallet } from '@solana/wallet-adapter-react';
import { useNetwork } from './networkContext';
import { resolveUrl } from '@/utils/resolveUrl';
import { MdOpenInNew } from 'react-icons/md';
import { BsStars } from 'react-icons/bs';
import TestNft from './TestNft';

function NftGallery() {
    const { publicKey } = useWallet();
    const { selectedNetwork } = useNetwork();
    const [nfts, setNfts] = useState([]);
    const [selectedNft, setSelectedNft] = useState<any>(null);
    const [loading, setLoading ] = useState(true); 
    const [error, setError] = useState(false)


    useEffect(() => {
        if (!publicKey) return;

        setNfts([]);
        setLoading(true);
        setError(false);

        const address = publicKey.toBase58();

         fetchNFTs(address, selectedNetwork)
          .then((data) => setNfts(data)) 
          
            .catch((err) => {
                console.error(err);
                setError(true)
            })
            .finally(() => setLoading(false));
    }, [publicKey, selectedNetwork]);

    if (error) {
        <div className='flex flex-wrap gap-4 justify-center'>
            <p>Something went wrong, <br/>
            please try again!</p>
        </div>
    }

  return (
    <div className='flex flex-wrap w-full p-1 gap-1'> 
    
    { selectedNetwork === "Devnet" && (
        <TestNft/>
    )}


        
        {/* nft card */}
        <ul className='flex flex-wrap gap-4 list-none p-0 m-0 justify-center md:justify-between'>
            { error ? (
                <li className='text-neutral-400 text-sm'>
                    <p className='text-left pl-2'>
                    Something went wrong, <br/>
                    please try agin! 
                    </p>
                </li>
            ) : loading ? (
                <>
                {Array.from({ length: 6 }).map((_, i) => (
                 <li key={i} className='flex flex-col justify-between items-start h-[270px] w-[250px] bg-white dark:bg-[#606060] p-4 m-5 rounded-sm'>
                    <div className='animate-pulse bg-neutral-300 h-[200px] w-[220px] rounded-xs'></div>
                    <div className='animate-pulse bg-neutral-300 w-full h-[25px]'></div>
                </li>
                ))}
       
                </>
        ): nfts.length === 0 ? (
            <li className='text-neutral-400 text-sm'>
                <p className='text-left pl-2'>
                 No NFTs in this wallet
                </p>
            </li>
        ) : (
        <>
              {nfts.map((nft: any) => {
                const id = nft.id;
                const open = selectedNft?.id === nft.id;
                const nftInfo = nft.content?.metadata;

                const cluster = selectedNetwork === "devnet" ? "?cluster=devnet" : "";
                const explorerUrl = `https://explorer.solana.com/address/${nft.id}${cluster}`;
                return (
                <li key={id} className={open ? "col-span-2" : ""}>
                <div 
                    onClick={() => { setSelectedNft(open ? null : nft); }}
                    className={`${open ? "flex-row gap-3" : "flex-col  w-32 gap-1"} 
                    flex justify-between items-center h-fit glass-card !rounded-2xl p-2 m-2 cursor-pointer
                    transition-all duration-200`}
                >
                   <div className='w-26 h-26 shrink-0 overflow-hidden rounded-xl'>
                    <ImageWithSkeleton src={nft.content?.files?.[0]?.uri} />
                   </div>

   {!open && (
        <p className="text-sm font-bold truncate w-full text-left">
          {nft.content?.metadata?.name ?? "Unnamed"}
        </p>
      )}

           {open && (
        <div className="flex flex-col items-start gap-1 min-w-0 text-left">
            <p className="text-base font-bold">{nft.content?.metadata?.name ?? "Unnamed"}</p>
              {nft.content?.metadata?.description && (
            <p className="text-xs opacity-80 line-clamp-3">{nft.content.metadata.description}</p>
          )}
            <div className='flex flex-col w-full mt-1'>
                <span className='flex justify-between items-center p-0'>
                    <p className='text-xs'>Mint</p>
                    <p className="text-xs opacity-60">{id.slice(0, 4) + "..." + id.slice(-4)}</p>
                </span>
                <span className='flex justify-between items-center p-0'>
                    <p className='text-xs'>Explorer</p>
                    <a
                        href={explorerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-xs text-[var(--purple)]"
                    >
            Open <MdOpenInNew />
          </a>
                </span>

            </div>
          
          
        
        </div>
      )}

                </div>
            </li>    
            )}
            )}  
        </>
    )}

        </ul>
      

    </div>
  )
}

export default NftGallery
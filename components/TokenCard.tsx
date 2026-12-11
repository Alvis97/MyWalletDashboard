"use client"

import { useWallet } from '@solana/wallet-adapter-react';
import React, { use, useEffect, useState } from 'react';
import { fetchTokens } from '../services/tokenService';
import { useNetwork } from './networkContext';
import { VscSettings } from 'react-icons/vsc';
import { FaCircle, FaSquare } from 'react-icons/fa';
import { IoSearch } from 'react-icons/io5';
import TokenRow from './TokenRow';
import { fetchPrices } from '@/services/priceService';
import { Asset } from '@/lib/types';
import { addPrices, getChange, getTotal } from '@/lib/portfolio';

function TokenCard() {
  console.log("TokenCard renderas"); 

  const { publicKey } = useWallet();
  const { selectedNetwork } = useNetwork();
  const [ loading, setLoading ] = useState(true);
  const [ error, setError ] = useState(false);
  const [ tokens, setTokens ] = useState<Asset[]>([]);
  const [ prices, setPrices ] = useState({});
  const [ search, setSearch] = useState("");
  const [ hideSmallTokens, setHideSmallTokens ] = useState(false);

  const address = publicKey?.toBase58();

  useEffect(() => {
    console.log("effect körs, address:", address);

    if (!address) return;

    let ignore = false;

    const load = async () => {
      try{
        setLoading(true);
        setError(false)

        //hämta tokens
        const tokensData = await fetchTokens(address, selectedNetwork);

        //Plocka ut alla mint-adresser
        const mint = tokensData.map(asset => asset.mint);

        //Hämta priser för dom
        const priceData = await fetchPrices(mint);

        //spara men bara om priset är gammalt
        if(!ignore) {
          setTokens(tokensData);
          setPrices(priceData);
        }

      } catch(err) {
        console.error("Fel i load:", err); 
        if (!ignore) setError(true);
        

      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()

    return () => {
      ignore = true;
    };
  }, [address, selectedNetwork])

  const withPrices = addPrices(tokens, prices);
  const total = getTotal(withPrices);
  const change = getChange(withPrices);
   
     const visibleTokens = hideSmallTokens
     ? withPrices.filter(token => (token.value ?? 0) >= 1)
     : withPrices;

     const filteredSearch = visibleTokens.filter(token => 
      token.name?.toLowerCase().includes(search.toLowerCase())
     )

  const tokensValue = withPrices.map(token => token.value ?? 0); //Få en array med tokens values

  const tokensTotalValue = tokensValue.reduce((sum, value) => sum + value, 0); 
//Räkna ut procenten för varje token: tokenens totalValue / plånbokens total × 100.
   
  const TokenProcentage = tokensValue.map(value => {
      return value === 0 
      ? "0"
      : value / tokensTotalValue * 100;
  })



  return (
    <div className='flex flex-col  h-full min-h-0 p-3 md:p-5'>
        
      <div className='flex  flex-col items-start w-full'>
        <h1>Tokens</h1>
        <div className='flex w-full justify-between items-center'>
          <div className='flex gap-2'>
          <p>Assets</p>
          ·
          <p>${total.toFixed(2)}</p>
          </div>
          <button><VscSettings className='fill-[var(--purple)] h-5 w-5'/></button>
        </div>
      </div>

      <div className="relative my-2 w-full">
      <IoSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tokens..."
          aria-label="Search tokens"
          className="glass-card w-full py-2 pl-9 pr-4 text-sm focus:border-[var(--purple)]"
        />
      </div>

      <div className='w-full flex flex-col gap-2'> 
        <div className='glass-card flex gap-0.5 w-full h-4 rounded-full overflow-hidden'>
          <div className='bg-sky-500 h-full'></div>
          <div className='bg-sky-900 h-full flex-1'></div>
        </div>

      <div className='flex gap-4'>
        <div className='flex item-center gap-2'>
          <FaSquare />
          <p>SOL: ...%</p>
        </div>
        <div className='flex item-center gap-2'>     
          <FaSquare />
          <p>USD: ...%</p>
        </div>
      </div>
      </div>

      <div className='glass-card w-full h-fit p-4 mt-4 mb-2'>
        <div className='overscroll-y-auto flex flex-col'>
          {/* tokens (component) */}
          {filteredSearch.map(asset => (
          <TokenRow 
          key={asset.mint}
          symbol={asset.symbol ?? ""}
           name={asset.name ?? "Unknown"} 
           amount={asset.amount} 
           price={asset.price} 
           value={asset.value} 
           change24h={asset.change24h}
           />
          ))}
       
        </div>
      </div>

      <div className='flex justify-between'>
        <p>Hide small balances</p>
        <button onClick={() => setHideSmallTokens(!hideSmallTokens)}
          className={` ${!hideSmallTokens ? "bg-[var(--purple)]/5" : "none"} glass-card relative w-12 h-7 transform-all duration-300 rounded-full`}>
            <FaCircle className={`${hideSmallTokens ? "-translate-x-5" : "transalte-x-0"} top-1/2 -translate-y-1/2 right-1 transition-transform duration-300 fill-[var(--purple)] absolute`} />
        </button>
      </div>

     </div>
  )
}

export default TokenCard



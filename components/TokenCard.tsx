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

  //Tokendata & prices together
  const withPrices = addPrices(tokens, prices);
  //Total walletValue
  const total = getTotal(withPrices);
  //Totala wallet change
  const change = getChange(withPrices);

  //Hide tokens under $1 or view all
  const visibleTokens = hideSmallTokens
  ? withPrices.filter(token => (token.value ?? 0) >= 1)
  : withPrices;

  //Filtered search
  //Check if Input value matches any token
  const filteredSearch = visibleTokens.filter(token => 
  token.name?.toLowerCase().includes(search.toLowerCase())
  )

  // Token percentages
  // 1. Plånbokens totala värde → finns redan: total
  // 2. Gå igenom varje token (map över withPrices)
  // 3. Räkna ut tokenens value / total * 100
  // 4. Om total är 0 → percent blir null
  const tokensWithPercent = withPrices.map(token => {
    const percent = total === 0 ? null : token.value / total * 100;
    return { ...token, percent };
  });

  //Only tokens who are above 0%
  const tokensAbow0 = tokensWithPercent.filter(token => (token.percent ?? 0) > 0);

  // en färg per token, i ordning
const colors = [
  { bg: "bg-sky-500", text: "text-sky-500" },
  { bg: "bg-sky-900", text: "text-sky-900" },
  { bg: "bg-sky-300", text: "text-sky-300" },
  { bg: "bg-indigo-400", text: "text-indigo-400" },
];

  return (
    <div className='flex flex-col  h-full min-h-0 p-3 md:p-5'>
        
      <div className='flex  flex-col items-start w-full'>
        <h1>Tokens</h1>
        <div className='flex w-full justify-start items-center gap-2'>
          <p>Assets</p>
          ·
          <p>${total.toFixed(2)}</p>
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
    {tokensWithPercent.map((token, i) => (
      <div
        key={token.mint}
        className={`${colors[i % colors.length].bg} h-full`}
        style={{ width: `${token.percent ?? 0}%` }}
      />
    ))}
  </div>

  <div className='flex gap-4'>
    {tokensAbow0.map((token, i) => (
      <div key={token.mint} className='flex flex flex-wrap items-center gap-2'>
        <FaSquare className={colors[i % colors.length].text} />
        <p className='whitespace-nowrap'>
          {token.symbol}: {token.percent != null ? `${token.percent.toFixed(1)} %` : "-"}
        </p>
      </div>
    ))}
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



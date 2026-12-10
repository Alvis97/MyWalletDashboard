import React from 'react'

type TokenRowProps = {
    symbol: string;
    name: string;
    amount: number;
    price: number | null;
    totalValue: number;
    change24h: number | null;
};

function TokenRow({ symbol, name, amount, price, totalValue, change24h}: TokenRowProps) {

function changeColor(change24h : number | null | undefined) {
   if (change24h === null) return "text-[var(--textColor)]";
   if (change24h != undefined && change24h > 0) return "text-green-400";
   if (change24h != undefined && change24h < 0) return "text-red-400";
   return "text-[var(--textColor)]";
}

function TokenIcon({symbol}: {symbol: string}) {
    if (symbol === "SOL") return <img src="/solanaLogoMark (1).svg" alt="SOL" className='h-12 w-12 p-3' />;
    if (symbol === "USDC") return <img src="/USDC Token.svg" alt="USD" className='h-12 w-12 p-2' />;
    return <span className='flex items-center justify-center h-12 w-12 bg-[var(--spanColor)]'>
            <p>{symbol.slice(0, 4)}</p>
           </span>
}

  return (
    // Map igenom och printa Tokens
    <div className='flex w-full my-1'>
        
        <div className='flex gap-2 w-full'>
            <TokenIcon symbol={symbol}/>
            <div className='flex flex-col items-start justify-center gap-1'>
                <p className='font-bold'>{name}</p>
                <span className='text-xs p-0'>{amount === undefined ? "-" : amount.toFixed(2)} {symbol} · {price === null ? "-" :  `$${price?.toFixed(2)}`}</span>
            </div>
        </div>

        <div className='flex flex-col items-end justify-center w-full gap-1'>
            <p className='font-bold text-sm'>{totalValue != null ? `$${totalValue.toFixed(2)}` : '-'}</p>
            <p className={`${changeColor(change24h)} text-xs`}
            >
            {change24h !== null ? `${change24h.toFixed(2)} %` : "-"}
            </p>
        </div>
    </div>
  )
}

export default TokenRow
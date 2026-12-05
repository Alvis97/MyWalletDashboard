import React from 'react'

type TokenRowProps = {
    symbol: string;
    name: string;
    amount: number;
    price: number | null;
    value: number;
    change24h: number | null;
};

function TokenRow({ symbol, name, amount, price, value, change24h}: TokenRowProps) {

    if (name === "Unknown" && value === 0) return;

  return (
    // Map igenom och printa Tokens
    <div className='flex w-full'>
        
        <div className='flex gap-2 w-full'>
            <span className='flex items-center justify-center h-12 w-12 bg-[var(--spanColor)]'>
                <p>{symbol}</p>
            </span>
            <div className='flex flex-col items-start justify-center gap-1'>
                <p className='font-bold'>{name}</p>
                <span className='text-xs p-0'>{amount === undefined ? "-" : amount.toFixed(2)} {symbol} · {price !== null ? `$${price.toFixed(2)}` : "-"}</span>
            </div>
        </div>

        <div className='flex flex-col items-end justify-center w-full gap-1'>
            <p className='font-bold text-sm'>${value.toFixed(2)}</p>
            <p className={`${change24h !== null && change24h >= 0 ? "text-green-400" : "text-red-400"} text-xs`}
            >
            {change24h !== null ? `${change24h.toFixed(2)} %` : "-"}
            </p>
        </div>
    </div>
  )
}

export default TokenRow
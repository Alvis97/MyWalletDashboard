import React from 'react'

type TokenRowProps = {
    symbol: string;
    name: string;
    amount: number;
    price: number | null;
    totalValue: number;
    change24h: number | null;
};


console.log("TotalValue: ", totalValue);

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
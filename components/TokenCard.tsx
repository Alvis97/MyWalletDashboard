"use client"

import { useWallet } from '@solana/wallet-adapter-react'
import { Coins, Ticket } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { fetchTransaction, fetchTokens, fetchTokenPrice } from '../services/tokenService';
import TokenList from './TokenList';
import { useNetwork } from './networkContext';

function TokenCard() {
   

  return (
    <div className='flex flex-col justify-between h-full min-h-0 p-3 md:p-5'>
     <h3>Tokens</h3>
    </div>
  )
}

export default TokenCard



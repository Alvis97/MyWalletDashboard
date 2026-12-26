"use client"

import { Image } from 'lucide-react'
import React from 'react'
import NftGallery from './NftGallery'

function NFTcard() {

  return (
    <div className='flex flex-col h-full min-h-0 gap-5 p-3 md:p-5'>
        <div className='flex flex-col justify-end text-left w-full pb-4 px-2 md:pb-5 md:pt-10 md:px-0'>
            <h1>NFTs</h1>
            <p className='text-[var(--foreground)]/60'>Total Items</p>
        </div>

        <div className='flex flex-1 h-[80%] min-h-0 overflow-y-auto'>
            <NftGallery/>
        </div>
    </div>
  )
}

export default NFTcard
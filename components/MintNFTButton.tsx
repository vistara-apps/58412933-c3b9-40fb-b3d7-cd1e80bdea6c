'use client'

import { useState } from 'react'

interface MintNFTButtonProps {
  onMint: () => void
  disabled?: boolean
  variant?: 'default'
}

export function MintNFTButton({ onMint, disabled = false, variant = 'default' }: MintNFTButtonProps) {
  const [isMinting, setIsMinting] = useState(false)

  const handleMint = async () => {
    setIsMinting(true)
    try {
      await onMint()
    } finally {
      setIsMinting(false)
    }
  }

  return (
    <button
      onClick={handleMint}
      disabled={disabled || isMinting}
      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isMinting ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          <span>Minting NFT...</span>
        </div>
      ) : disabled ? (
        'Already Minted'
      ) : (
        'Mint Story as NFT'
      )}
    </button>
  )
}

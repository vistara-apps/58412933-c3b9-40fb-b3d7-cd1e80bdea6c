export const APP_CONFIG = {
  name: 'Narrative Alchemy',
  tagline: 'Forge Your NFT Character\'s Legend, One Story at a Time',
  description: 'Generate fantasy stories for your NFT characters and mint them as unique digital assets',
} as const

export const STORY_CONFIG = {
  maxPromptLength: 500,
  maxCharacterNameLength: 50,
  minStoryLength: 100,
  maxStoryLength: 1000,
} as const

export const NFT_CONFIG = {
  contractAddress: process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS || '',
  chainId: 8453, // Base mainnet
} as const

export const API_ENDPOINTS = {
  generateStory: '/api/generate-story',
  mintNFT: '/api/mint-nft',
} as const

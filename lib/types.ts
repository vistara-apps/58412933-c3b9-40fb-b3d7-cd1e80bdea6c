export interface User {
  userId: string
  farcasterId?: string
  walletAddress?: string
}

export interface Character {
  characterId: string
  userId: string
  name: string
  description: string
  imageUri?: string
  nftContractAddress?: string
  tokenId?: string
}

export interface Story {
  storyId: string
  characterId: string
  prompt: string
  generatedText: string
  creationTimestamp: number
  isNFTMinted: boolean
  nftTokenUri?: string
}

export interface StoryGenerationRequest {
  characterName: string
  prompt: string
  userId?: string
}

export interface StoryGenerationResponse {
  story: string
  characterId?: string
  storyId?: string
}

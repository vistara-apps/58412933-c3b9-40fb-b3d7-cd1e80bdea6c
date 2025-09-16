'use client'

import { MintNFTButton } from './MintNFTButton'

interface Story {
  id: string
  characterId: string
  prompt: string
  generatedText: string
  creationTimestamp: number
  isNFTMinted: boolean
}

interface StoryOutputDisplayProps {
  story: Story
  onMintNFT: () => void
  onStartOver: () => void
}

export function StoryOutputDisplay({ story, onMintNFT, onStartOver }: StoryOutputDisplayProps) {
  return (
    <div className="space-y-6">
      <div className="card">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-text-primary mb-2">
            Your Generated Story
          </h3>
          <p className="text-xs text-text-secondary">
            Generated on {new Date(story.creationTimestamp).toLocaleDateString()}
          </p>
        </div>
        
        <div className="bg-background rounded-md p-4 mb-4">
          <p className="text-text-primary leading-relaxed whitespace-pre-wrap">
            {story.generatedText}
          </p>
        </div>

        <div className="flex flex-col space-y-3">
          <MintNFTButton
            onMint={onMintNFT}
            disabled={story.isNFTMinted}
            variant="default"
          />
          
          <button
            onClick={onStartOver}
            className="btn-secondary"
          >
            Generate Another Story
          </button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { StoryInputForm } from './StoryInputForm'
import { StoryOutputDisplay } from './StoryOutputDisplay'
import { CharacterCard } from './CharacterCard'

interface Character {
  id: string
  name: string
  description: string
  imageUri?: string
}

interface Story {
  id: string
  characterId: string
  prompt: string
  generatedText: string
  creationTimestamp: number
  isNFTMinted: boolean
}

export function StoryGenerator() {
  const [currentStep, setCurrentStep] = useState<'input' | 'output'>('input')
  const [character, setCharacter] = useState<Character | null>(null)
  const [story, setStory] = useState<Story | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerateStory = async (characterName: string, prompt: string) => {
    setIsGenerating(true)
    
    try {
      // Create character
      const newCharacter: Character = {
        id: Date.now().toString(),
        name: characterName,
        description: prompt,
      }
      setCharacter(newCharacter)

      // Generate story
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          characterName,
          prompt,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate story')
      }

      const data = await response.json()
      
      const newStory: Story = {
        id: Date.now().toString(),
        characterId: newCharacter.id,
        prompt,
        generatedText: data.story,
        creationTimestamp: Date.now(),
        isNFTMinted: false,
      }
      
      setStory(newStory)
      setCurrentStep('output')
    } catch (error) {
      console.error('Error generating story:', error)
      alert('Failed to generate story. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleMintNFT = async () => {
    if (!story || !character) return
    
    try {
      // This would integrate with Base blockchain for NFT minting
      console.log('Minting NFT for story:', story.id)
      alert('NFT minting functionality would be implemented here')
    } catch (error) {
      console.error('Error minting NFT:', error)
      alert('Failed to mint NFT. Please try again.')
    }
  }

  const handleStartOver = () => {
    setCurrentStep('input')
    setCharacter(null)
    setStory(null)
  }

  return (
    <div className="space-y-6">
      {currentStep === 'input' && (
        <StoryInputForm
          onGenerateStory={handleGenerateStory}
          isGenerating={isGenerating}
        />
      )}
      
      {currentStep === 'output' && character && story && (
        <div className="space-y-6">
          <CharacterCard character={character} variant="compact" />
          <StoryOutputDisplay
            story={story}
            onMintNFT={handleMintNFT}
            onStartOver={handleStartOver}
          />
        </div>
      )}
    </div>
  )
}

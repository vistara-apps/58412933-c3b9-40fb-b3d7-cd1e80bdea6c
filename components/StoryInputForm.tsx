'use client'

import { useState } from 'react'

interface StoryInputFormProps {
  onGenerateStory: (characterName: string, prompt: string) => void
  isGenerating: boolean
}

export function StoryInputForm({ onGenerateStory, isGenerating }: StoryInputFormProps) {
  const [characterName, setCharacterName] = useState('')
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!characterName.trim() || !prompt.trim()) return
    onGenerateStory(characterName.trim(), prompt.trim())
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-xl font-bold text-accent mb-2">
          Enter your prompt
        </h2>
        <p className="text-text-secondary text-sm">
          Describe your character and the adventure you want to create
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="characterName" className="block text-sm font-medium text-text-primary mb-2">
            Character Name
          </label>
          <input
            id="characterName"
            type="text"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="Enter character name..."
            className="input-field"
            disabled={isGenerating}
            required
          />
        </div>

        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-text-primary mb-2">
            Story Prompt
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt..."
            rows={4}
            className="input-field resize-none"
            disabled={isGenerating}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isGenerating || !characterName.trim() || !prompt.trim()}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Generating Story...</span>
            </div>
          ) : (
            'Generate Story'
          )}
        </button>
      </form>
    </div>
  )
}

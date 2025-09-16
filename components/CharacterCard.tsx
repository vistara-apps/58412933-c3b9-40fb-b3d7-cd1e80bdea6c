'use client'

interface Character {
  id: string
  name: string
  description: string
  imageUri?: string
}

interface CharacterCardProps {
  character: Character
  variant: 'compact'
}

export function CharacterCard({ character, variant }: CharacterCardProps) {
  if (variant === 'compact') {
    return (
      <div className="card">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">
              {character.name.charAt(0).toUpperCase()}
            </span>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-text-primary truncate">
              {character.name}
            </h3>
            <p className="text-sm text-text-secondary mt-1 line-clamp-2">
              {character.description}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return null
}

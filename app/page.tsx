import { AppShell } from '../components/AppShell'
import { StoryGenerator } from '../components/StoryGenerator'

export default function Home() {
  return (
    <AppShell>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8 max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-text-primary mb-2">
              Narrative Alchemy
            </h1>
            <p className="text-text-secondary text-sm">
              Forge Your NFT Character&apos;s Legend, One Story at a Time
            </p>
          </div>
          
          <StoryGenerator />
        </div>
      </div>
    </AppShell>
  )
}

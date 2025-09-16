# Narrative Alchemy

Forge Your NFT Character's Legend, One Story at a Time.

A Base MiniKit app that generates fantasy stories for NFT characters using AI and allows users to mint them as unique digital assets.

## Features

- **Prompt-to-Story Generation**: Input character details and prompts to generate engaging fantasy stories
- **Story Customization**: Control narrative elements and character traits
- **NFT Integration**: Mint generated stories as NFTs on Base blockchain
- **Social Integration**: Built for Base App with MiniKit integration

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OnchainKit API key
- OpenAI API key (or OpenRouter API key)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd narrative-alchemy
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your API keys in `.env.local`:
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `OPENAI_API_KEY`: Your OpenAI API key (or `OPENROUTER_API_KEY` for OpenRouter)

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Enter Character Details**: Provide a character name and story prompt
2. **Generate Story**: Click "Generate Story" to create a fantasy narrative
3. **Review Story**: Read the generated story and character details
4. **Mint NFT**: Optionally mint the story as an NFT on Base blockchain
5. **Share**: Share your character's legend with others

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet Integration**: MiniKit + OnchainKit
- **AI**: OpenAI GPT (or OpenRouter)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Architecture

### Data Models

- **User**: Basic user information and wallet address
- **Character**: NFT character details and metadata
- **Story**: Generated narratives with minting status

### API Endpoints

- `POST /api/generate-story`: Generate story from character prompt
- `POST /api/mint-nft`: Mint story as NFT (to be implemented)

### Components

- `AppShell`: Main app container with MiniKit integration
- `StoryInputForm`: Character and prompt input interface
- `StoryOutputDisplay`: Generated story presentation
- `CharacterCard`: Character information display
- `MintNFTButton`: NFT minting interface

## Development

### Project Structure

```
app/                 # Next.js app directory
├── api/            # API routes
├── globals.css     # Global styles
├── layout.tsx      # Root layout
├── page.tsx        # Home page
└── providers.tsx   # App providers

components/         # React components
├── AppShell.tsx
├── StoryGenerator.tsx
├── StoryInputForm.tsx
├── StoryOutputDisplay.tsx
├── CharacterCard.tsx
└── MintNFTButton.tsx

lib/               # Utilities and types
├── types.ts
├── utils.ts
└── constants.ts
```

### Key Features Implementation

1. **Story Generation**: Uses OpenAI API with fantasy-focused prompts
2. **MiniKit Integration**: Proper provider setup for Base App compatibility
3. **Responsive Design**: Mobile-first approach with Tailwind CSS
4. **Type Safety**: Full TypeScript implementation
5. **Error Handling**: Comprehensive error boundaries and loading states

## Deployment

The app is designed to be deployed as a Base MiniApp. Ensure all environment variables are properly configured in your deployment environment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

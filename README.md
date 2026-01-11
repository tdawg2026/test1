# ETH Wallet App with Telegram Authentication

A modern Ethereum wallet web application that allows users to sign up and sign in using Telegram, and manage their ETH wallet with balance viewing and transaction capabilities.

## Features

- 🔐 **Telegram Authentication**: Sign up and sign in using your Telegram account
- 💰 **Ethereum Wallet Integration**: Connect your MetaMask or other Web3 wallet
- 💵 **Balance Display**: View your ETH balance in real-time
- 📤 **Send Transactions**: Send ETH to any Ethereum address
- 🎨 **Modern UI**: Beautiful, responsive design with dark mode support
- 🔄 **Auto-refresh**: Automatic balance updates and wallet connection management

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **ethers.js v6** - Ethereum wallet interaction
- **Telegram Web App SDK** - Telegram authentication integration
- **@twa-dev/sdk** - Telegram Web App SDK wrapper

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Web3 wallet (MetaMask recommended) installed in your browser
- For Telegram integration: A Telegram bot configured as a Web App (optional for local development)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Development Mode (Outside Telegram)

When running locally outside of Telegram, the app includes a demo mode:

1. Click "Sign in with Telegram" to create a demo user
2. Click "Connect Wallet" to connect your MetaMask or other Web3 wallet
3. View your ETH balance and send transactions

### Telegram Web App Mode

To use this app as a Telegram Web App:

1. Create a Telegram bot using [@BotFather](https://t.me/botfather)
2. Set up your bot as a Web App:
   ```
   /newapp
   ```
3. Configure your Web App with your deployed URL
4. Deploy this app to a hosting service (Vercel, Netlify, etc.)
5. Users can access your app through Telegram

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── AuthForm.tsx          # Telegram sign-in form
│   │   └── WalletDashboard.tsx   # Main wallet interface
│   ├── contexts/
│   │   ├── TelegramContext.tsx   # Telegram auth state management
│   │   └── WalletContext.tsx     # Ethereum wallet state management
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Main page (router)
│   └── globals.css               # Global styles
├── public/                       # Static assets
└── package.json                  # Dependencies
```

## Features Explained

### Telegram Authentication

The app uses Telegram's Web App SDK to authenticate users. When opened within Telegram, user information is automatically available. For development/testing outside Telegram, a demo mode is available.

### Wallet Connection

The app supports any Web3 wallet that injects the `ethereum` object into the browser (MetaMask, Coinbase Wallet, etc.). Once connected, users can:
- View their ETH balance
- Send ETH transactions
- Disconnect their wallet

### Security Notes

- Always verify transaction details before confirming
- The app uses browser localStorage for session persistence (not recommended for production)
- For production, implement proper backend authentication and session management
- Never share your private keys or seed phrases

## Building for Production

```bash
npm run build
npm start
```

## Environment Variables

Currently, no environment variables are required for basic functionality. For production deployment with Telegram:

- Ensure your app URL is configured in your Telegram bot settings
- Consider adding API keys for enhanced security features

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted servers

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for your own purposes.

## Notes

- This is a demonstration application
- For production use, implement proper backend authentication
- Add error handling and transaction confirmation dialogs
- Consider adding transaction history
- Implement proper session management with secure tokens

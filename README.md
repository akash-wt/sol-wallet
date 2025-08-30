


https://github.com/user-attachments/assets/ad7d4896-7d2b-4df3-ac90-f65cb4343568



## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Phantom wallet browser extension (recommended)

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd solana-wallet-app
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Install required packages:

```bash
npm install @solana/wallet-adapter-react @solana/wallet-adapter-react-ui @solana/wallet-adapter-wallets axios
```

## Usage

1. Start the development server:

```bash
npm run dev
# or
yarn dev
```

2. Open your browser and navigate to `http://localhost:3000`

3. Connect your Phantom wallet using the "Select Wallet" button

4. Once connected, your wallet address will be displayed

5. Toggle between BONK and SOL to view real-time prices

## Configuration

### Solana Network

The app is configured to use Alchemy's Solana devnet endpoint:

```
https://solana-devnet.g.alchemy.com/v2/6AmDWOqyYR46J3sGghnHIkg_04v5YzZb
```

**Note**: Replace this with your own Alchemy API key for production use.

### Supported Wallets

Currently configured for:

- Phantom Wallet

Additional wallets can be added by importing them from `@solana/wallet-adapter-wallets` and adding them to the wallets array.

## API Integration

The app fetches cryptocurrency prices from the CoinGecko API:

- **Endpoint**: `https://api.coingecko.com/api/v3/simple/price`
- **Update Frequency**: Every 10 seconds
- **Supported Tokens**: BONK, SOL

## Code Structure

```
src/
├── App.tsx                 # Main application component
├── components/
│   └── Dashboard.tsx      # Dashboard with wallet and price display
└── styles/
    └── globals.css        # Global styles including wallet adapter CSS


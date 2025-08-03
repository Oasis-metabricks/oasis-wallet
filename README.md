# 🏦 OASIS Wallet UI

A modern, secure multi-chain wallet interface built with the **T3 Stack** (TypeScript, Tailwind CSS, tRPC, Next.js, Prisma) that integrates with the OASIS wallet API.

## ✨ Features

### 🎯 **Multi-Chain Support**
- **Ethereum** - Full ERC-20 token support
- **Solana** - SOL and SPL token management
- **Polygon** - MATIC and ERC-20 tokens
- **Arbitrum** - ARB and ERC-20 tokens
- **Extensible** - Easy to add new blockchain networks

### 🔐 **Security Features**
- **Private Key Encryption** - All private keys are encrypted and stored locally
- **Multi-Layer Security** - Multiple encryption layers for enhanced protection
- **Secure Import/Export** - Safe wallet import from external sources
- **Read-Only Mode** - View wallets without exposing private keys

### 💼 **Wallet Management**
- **Unified Interface** - Manage all blockchains from one dashboard
- **Default Wallet System** - Set default wallets per blockchain
- **Cross-Chain Transactions** - Send between different networks
- **Transaction History** - Complete transaction tracking and history

### 🎨 **Modern UI/UX**
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Mode** - Automatic theme switching
- **Smooth Animations** - Framer Motion powered interactions
- **Accessibility** - WCAG compliant design

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- OASIS API running locally

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd oasis-wallet-ui

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
# OASIS API Configuration
NEXT_PUBLIC_OASIS_API_URL=http://localhost:5000
NEXT_PUBLIC_OASIS_API_VERSION=v1

# Database (if using Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/oasis_wallet"

# Authentication (optional)
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
```

### Development

```bash
# Start the development server
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🏗️ Architecture

### **Frontend Stack**
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Smooth animations
- **Zustand** - State management
- **React Hook Form** - Form handling

### **Backend Integration**
- **OASIS API** - RESTful wallet management
- **tRPC** - Type-safe API client (planned)
- **Prisma** - Database ORM (planned)

### **Key Components**

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main dashboard
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   └── wallet/            # Wallet-specific components
│       ├── WalletCard.tsx
│       ├── WalletGrid.tsx
│       └── SendTransactionModal.tsx
├── lib/
│   ├── types.ts           # TypeScript definitions
│   ├── utils.ts           # Utility functions
│   └── store.ts           # Zustand state management
└── styles/
    └── globals.css        # Global styles
```

## 🎨 UI Components

### **WalletCard**
Displays individual wallet information with:
- Balance and USD equivalent
- Wallet address with copy functionality
- Provider type badges
- Send transaction button
- Default wallet management

### **WalletGrid**
Grid layout for multiple wallets with:
- Responsive grid (1-4 columns)
- Empty state for new users
- Summary statistics
- Import/Export/Create actions

### **SendTransactionModal**
Transaction sending interface with:
- Form validation
- Cross-chain support
- Real-time balance checking
- Transaction confirmation

## 🔧 Configuration

### **Tailwind CSS**
Custom wallet-themed colors and animations:

```css
/* Wallet provider colors */
.wallet-ethereum { @apply bg-[#627EEA]; }
.wallet-solana { @apply bg-[#9945FF]; }
.wallet-polygon { @apply bg-[#8247E5]; }
.wallet-arbitrum { @apply bg-[#28A0F0]; }
```

### **State Management**
Zustand store for wallet state:

```typescript
interface WalletStore {
  user: User | null;
  wallets: Record<ProviderType, Wallet[]>;
  selectedWallet: Wallet | null;
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadWallets: (userId: string) => Promise<void>;
  sendTransaction: (request: WalletTransactionRequest) => Promise<void>;
  importWallet: (request: WalletImportRequest) => Promise<void>;
  setDefaultWallet: (walletId: string, providerType: ProviderType) => Promise<void>;
}
```

## 🔌 API Integration

### **OASIS Wallet API Endpoints**

The UI integrates with the OASIS wallet API:

```typescript
// Load wallets
GET /api/wallet/load_wallets_by_id/{avatarId}

// Send transaction
POST /api/wallet/send_token
{
  "fromWalletAddress": "0x...",
  "toWalletAddress": "0x...",
  "fromProviderType": "EthereumOASIS",
  "toProviderType": "EthereumOASIS",
  "amount": 0.1,
  "memoText": "Payment"
}

// Import wallet
POST /api/wallet/import_wallet_private_key_by_id/{avatarId}
{
  "key": "private_key_here",
  "providerToImportTo": "EthereumOASIS"
}

// Set default wallet
POST /api/wallet/set_default_wallet_by_id/{avatarId}/{walletId}
```

## 🎯 Usage Examples

### **Creating a New Wallet**
```typescript
const handleCreateWallet = async (providerType: ProviderType) => {
  const response = await fetch('/api/wallet/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ providerType })
  });
  const wallet = await response.json();
  // Update store
};
```

### **Sending a Transaction**
```typescript
const handleSendTransaction = async (request: WalletTransactionRequest) => {
  const response = await fetch('/api/wallet/send_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request)
  });
  const transaction = await response.json();
  // Update transaction history
};
```

### **Importing External Wallet**
```typescript
const handleImportWallet = async (privateKey: string, providerType: ProviderType) => {
  const response = await fetch('/api/wallet/import_wallet_private_key_by_id/user123', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: privateKey, providerToImportTo: providerType })
  });
  const walletId = await response.json();
  // Reload wallets
};
```

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### **Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🔒 Security Considerations

### **Private Key Handling**
- Private keys are encrypted before storage
- Keys are only stored locally
- UI never displays full private keys
- Secure key derivation from mnemonic phrases

### **API Security**
- All API calls use HTTPS
- Authentication required for sensitive operations
- Rate limiting on API endpoints
- Input validation on all forms

### **Best Practices**
- Never log private keys
- Use environment variables for secrets
- Implement proper error handling
- Regular security audits

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### **Development Guidelines**
- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Write accessible components
- Add proper error handling
- Include loading states

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OASIS Team** - For the comprehensive wallet API
- **T3 Stack** - For the excellent development stack
- **Radix UI** - For accessible component primitives
- **Tailwind CSS** - For the utility-first CSS framework

---

**Built with ❤️ by the OASIS Team** 
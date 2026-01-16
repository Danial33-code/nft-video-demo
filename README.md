# NFT-Gated Video Platform Demo

A production-ready demonstration of token-gated video content using NFT ownership verification on Polygon blockchain.

## 🎯 Features

- **NFT-Based Access Control**: Verify ownership of ERC-721/1155 NFTs on-chain
- **Wallet Authentication**: Seamless MetaMask/WalletConnect integration
- **Backend Verification**: Server-side NFT ownership checks (not just UI gating)
- **Signed URLs**: Time-limited, cryptographically signed video streams
- **Watermarking**: Wallet-based overlay on video content
- **Modern UI**: Sleek, responsive design with animations
- **Polygon Network**: Low fees, fast confirmation times

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript, TailwindCSS
- **Web3**: Viem, Wagmi, RainbowKit
- **Blockchain**: Polygon (Layer 2)
- **Styling**: TailwindCSS with custom animations
- **Video**: HTML5 video with CDN delivery simulation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- MetaMask or compatible Web3 wallet
- (Optional) Polygon testnet/mainnet NFTs for testing

### Installation

1. **Clone or download this project**

```bash
cd nft-gated-video-platform
```

2. **Install dependencies**

```bash
npm install
```

3. **Get WalletConnect Project ID** (Required)

- Go to [WalletConnect Cloud](https://cloud.walletconnect.com)
- Create a new project
- Copy your Project ID
- Update `app/providers.tsx` line 13:

```typescript
projectId: 'YOUR_PROJECT_ID', // Replace with your actual Project ID
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open in browser**

Navigate to `http://localhost:3000`

## 📋 How It Works

### Flow Diagram

```
User → Connect Wallet
  ↓
Frontend: Check NFT Balance (Viem)
  ↓
Backend API: Verify Ownership On-Chain
  ↓
Has NFT? → YES → Generate Signed URL → Grant Access
         → NO  → Show Access Denied
```

### Key Components

1. **`app/page.tsx`**: Main page with wallet connection and access logic
2. **`app/providers.tsx`**: Web3 provider configuration (Wagmi + RainbowKit)
3. **`app/components/VideoPlayer.tsx`**: Protected video player component
4. **`app/components/AccessDenied.tsx`**: Access denial UI with instructions
5. **`app/api/verify/route.ts`**: Backend NFT verification endpoint

## 🔐 Security Features

### Backend Verification
- NFT ownership checked server-side via Viem
- Direct blockchain RPC calls (not relying on frontend)
- Contract address and ABI validation

### Signed URLs
- Time-limited access (2-hour expiration)
- HMAC-SHA256 signatures
- Prevents URL sharing

### Watermarking
- Wallet address overlay on video
- Deters unauthorized distribution
- Configurable opacity and position

## ⚙️ Configuration

### Change NFT Contract

Edit `app/page.tsx` and `app/api/verify/route.ts`:

```typescript
// Replace with your NFT contract address
const NFT_CONTRACT_ADDRESS = '0xYourContractAddress' as const;

// Update chain if needed
const CHAIN_ID = 137; // 137 = Polygon, 80002 = Polygon Amoy (testnet)
```

### Change Blockchain Network

Edit `app/providers.tsx`:

```typescript
import { polygon, polygonAmoy, mainnet } from 'wagmi/chains';

chains: [polygon, polygonAmoy], // Add/remove chains as needed
```

### Update Video Source

For production, replace the demo video in `app/components/VideoPlayer.tsx`:

```typescript
// Replace with your CDN or streaming service
const demoVideoUrl = 'https://your-cdn.com/videos/premium-content.mp4';
```

## 🎨 Customization

### Branding

1. **Colors**: Edit `app/globals.css` CSS variables
2. **Fonts**: Update `tailwind.config.js` and import in `globals.css`
3. **Logo**: Add your logo to `app/page.tsx` header section

### Features

Enable/disable features in components:
- Watermarking: `VideoPlayer.tsx`
- Access requirements: `AccessDenied.tsx`
- Animations: TailwindCSS classes

## 📦 Deployment

### Vercel (Recommended)

1. **Push to GitHub**

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

2. **Deploy to Vercel**

- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variable: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
- Deploy!

### Other Platforms

Works on any platform supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted

## 🧪 Testing

### With Test NFTs

1. Get Polygon Amoy testnet MATIC from [faucet](https://faucet.polygon.technology/)
2. Mint a test NFT on Amoy
3. Update contract address to your test NFT
4. Connect with wallet containing test NFT

### Demo Mode

The demo uses a real Polygon contract. To test:
- Use any wallet with Polygon NFTs
- Or modify code to bypass verification for testing

## 🔧 Troubleshooting

### "Cannot read properties of undefined"
- Ensure WalletConnect Project ID is set correctly
- Check that wallet is connected to Polygon network

### "NFT verification failed"
- Verify contract address is correct
- Ensure RPC endpoint is working
- Check network ID matches (137 for Polygon mainnet)

### Videos not loading
- Check video URL is accessible
- Verify CORS settings if using custom CDN
- Test video URL directly in browser

## 📚 Architecture

### Frontend Architecture
```
app/
├── page.tsx              # Main page logic
├── layout.tsx            # Root layout
├── providers.tsx         # Web3 providers
├── globals.css           # Global styles
├── components/
│   ├── Hero.tsx          # Landing hero
│   ├── Features.tsx      # Feature showcase
│   ├── VideoPlayer.tsx   # Protected video
│   └── AccessDenied.tsx  # Access denial UI
└── api/
    └── verify/
        └── route.ts      # Backend verification
```

### Backend Flow
1. Client requests verification
2. Server reads NFT balance from blockchain
3. Generates time-limited signed URL
4. Returns URL with expiration timestamp
5. Client plays video with watermark

## 🤝 Production Considerations

### For Real Production Use:

1. **Implement proper signed URLs**
   - Use HMAC with secret key
   - Add timestamp validation
   - Rotate signing keys periodically

2. **Add rate limiting**
   - Prevent abuse of verification endpoint
   - Implement request throttling

3. **Enhanced security**
   - Add nonce to prevent replay attacks
   - Implement session management
   - Use secure cookie handling

4. **Video hosting**
   - Use proper CDN (Cloudflare Stream, AWS CloudFront)
   - Implement HLS/DASH streaming
   - Add DRM for high-value content

5. **Analytics**
   - Track access patterns
   - Monitor NFT verification success rates
   - Log unauthorized access attempts

6. **Caching**
   - Cache NFT ownership checks (with expiration)
   - Reduce blockchain RPC calls
   - Improve response times

## 📄 License

MIT License - feel free to use for your projects!

## 🙋 Support

For issues or questions:
- Check the troubleshooting section
- Review component code comments
- Test with simplified setup first

## 🎯 Next Steps

1. Deploy to Vercel
2. Add your own NFT contract
3. Integrate real video content
4. Customize branding
5. Add analytics
6. Scale to production

---

**Built by Realz Solutions** | Demonstrating Web3 video platform capabilities

import { NextResponse } from 'next/server';
import { createPublicClient, http } from 'viem';
import { polygon } from 'viem/chains';

// NFT Contract ABI (ERC-721)
const NFT_ABI = [
  {
    inputs: [{ name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

// Demo NFT Contract Address
const NFT_CONTRACT_ADDRESS = '0x2953399124F0cBB46d2CbACD8A89cF0599974963' as const;

// Create Viem client
const client = createPublicClient({
  chain: polygon,
  transport: http(),
});

export async function POST(request: Request) {
  try {
    const { address } = await request.json();

    if (!address) {
      return NextResponse.json(
        { error: 'Wallet address is required' },
        { status: 400 }
      );
    }

    // Verify NFT ownership on-chain
    const balance = await client.readContract({
      address: NFT_CONTRACT_ADDRESS,
      abi: NFT_ABI,
      functionName: 'balanceOf',
      args: [address as `0x${string}`],
    });

    const hasAccess = Number(balance) > 0;

    if (!hasAccess) {
      return NextResponse.json(
        { 
          hasAccess: false, 
          message: 'No NFT found in wallet',
          balance: Number(balance)
        },
        { status: 403 }
      );
    }

    // In production, generate a time-limited signed URL here
    // For demo purposes, we'll return access granted
    const signedUrl = generateSignedUrl(address);

    return NextResponse.json({
      hasAccess: true,
      signedUrl,
      balance: Number(balance),
      expiresIn: 7200, // 2 hours in seconds
    });

  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: 'Failed to verify NFT ownership' },
      { status: 500 }
    );
  }
}

// Simulated signed URL generation
function generateSignedUrl(address: string): string {
  // In production, this would:
  // 1. Generate HMAC signature with secret key
  // 2. Include expiration timestamp
  // 3. Add wallet address for watermarking
  // 4. Return CDN URL with signature params
  
  const timestamp = Date.now();
  const signature = Buffer.from(`${address}-${timestamp}`).toString('base64');
  
  // Demo video URL with signature
  return `https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4?sig=${signature}&wallet=${address.slice(0, 10)}`;
}

'use client';

import { useState, useEffect } from 'react';
import { useAccount, useReadContract } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import VideoPlayer from './components/VideoPlayer';
import Hero from './components/Hero';
import Features from './components/Features';
import AccessDenied from './components/AccessDenied';

// Mock NFT Contract ABI (ERC-721)
const NFT_ABI = [
  {
    inputs: [{ name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

// Demo NFT Contract Address (Polygon Mainnet - Bored Ape Yacht Club clone for demo)
const NFT_CONTRACT_ADDRESS = '0x2953399124F0cBB46d2CbACD8A89cF0599974963' as const;
const CHAIN_ID = 137; // Polygon Mainnet

export default function Home() {
  const { address, isConnected } = useAccount();
  const [hasAccess, setHasAccess] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  // Check NFT ownership
  const { data: balance, isError, isLoading } = useReadContract({
    address: NFT_CONTRACT_ADDRESS,
    abi: NFT_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    chainId: CHAIN_ID,
  });

  useEffect(() => {
    if (isConnected && address) {
      setIsChecking(true);
      
      // Simulate backend verification
setTimeout(() => {
  // Check if user owns at least 1 NFT
  const ownsNFT = balance !== undefined && Number(balance) > 0;
  setHasAccess(ownsNFT);
  setIsChecking(false);
}, 1500);
    } else {
      setHasAccess(false);
      setIsChecking(false);
    }
  }, [balance, isConnected, address]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#0a0a0f]">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4 glass-effect border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-display font-bold gradient-text">NFT Video Platform</h1>
              <p className="text-xs text-gray-400">Token-Gated Premium Content</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </header>

      <div className="relative z-10">
        {!isConnected ? (
          <Hero />
        ) : isChecking ? (
          <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h2 className="text-2xl font-display font-bold mb-2">Verifying Access...</h2>
            <p className="text-gray-400">Checking NFT ownership on Polygon</p>
          </div>
        ) : hasAccess ? (
          <VideoPlayer />
        ) : (
          <AccessDenied />
        )}

        {!isConnected && <Features />}
      </div>

      {/* Footer */}
      <footer className="relative z-10 mt-20 px-6 py-8 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p className="text-sm">
            Built by <span className="gradient-text font-semibold">Realz Solutions</span> • 
            Powered by Polygon • Demo Project
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:text-purple-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-purple-400 transition-colors">GitHub</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

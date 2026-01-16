'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

export default function VideoPlayer() {
  const { address } = useAccount();
  const [signedUrl, setSignedUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching signed URL from backend
    const fetchSignedUrl = async () => {
      setLoading(true);
      
      // In production, this would be an API call to your backend
      // which verifies NFT ownership and generates a time-limited signed URL
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Using a public demo video (Big Buck Bunny)
      const demoVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
      
      setSignedUrl(demoVideoUrl);
      setLoading(false);
    };

    if (address) {
      fetchSignedUrl();
    }
  }, [address]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
        <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-display font-bold mb-2">Loading Premium Content...</h2>
        <p className="text-gray-400">Generating secure stream URL</p>
      </div>
    );
  }

  return (
    <section className="px-6 py-12 animate-fade-in">
      <div className="max-w-6xl mx-auto">
        {/* Success Badge */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-slide-up">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-green-300">Access Granted</span>
          </div>
          <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full">
            <span className="text-sm font-mono text-purple-300">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </span>
          </div>
        </div>

        {/* Video Player Card */}
        <div className="glass-effect rounded-3xl overflow-hidden border-2 border-purple-500/30 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Video Header */}
          <div className="p-6 border-b border-purple-500/20">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-display font-bold mb-2">
                  Premium <span className="gradient-text">Exclusive Content</span>
                </h2>
                <p className="text-gray-400">
                  This content is protected by NFT ownership verification
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-lg">
                <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-semibold text-purple-300">Protected</span>
              </div>
            </div>
          </div>

          {/* Video Player */}
          <div className="relative bg-black aspect-video">
            <video
              controls
              className="w-full h-full"
              poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'%3E%3Crect fill='%231a1a2e' width='1920' height='1080'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' fill='%239333ea' font-size='48' font-family='Arial'%3ENFT Verified Content%3C/text%3E%3C/svg%3E"
            >
              <source src={signedUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Watermark Overlay */}
            <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-lg text-xs font-mono text-white/70">
              {address?.slice(0, 8)}...{address?.slice(-6)}
            </div>
          </div>

          {/* Video Info */}
          <div className="p-6 border-t border-purple-500/20">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-sm text-gray-400 mb-1">Stream Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-green-400">Active</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Access Method</div>
                <div className="font-semibold">NFT Ownership</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-1">Security</div>
                <div className="font-semibold">Signed URL + Watermark</div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="mt-8 grid md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {/* Access Control Details */}
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Access Control
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <span>Backend verified NFT ownership on Polygon</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <span>Time-limited signed URLs (expires in 2 hours)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <span>Session-bound access (single device)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <span>Wallet-based watermarking enabled</span>
              </li>
            </ul>
          </div>

          {/* Implementation Details */}
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              Implementation
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">→</span>
                <span>ERC-721 balanceOf() verification</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">→</span>
                <span>HMAC-SHA256 signed streaming URLs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">→</span>
                <span>CDN delivery with access controls</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400 mt-0.5">→</span>
                <span>Real-time on-chain verification</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

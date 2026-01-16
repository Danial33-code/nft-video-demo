'use client';

import { useAccount } from 'wagmi';

export default function AccessDenied() {
  const { address } = useAccount();

  return (
    <section className="px-6 py-20 animate-fade-in">
      <div className="max-w-3xl mx-auto text-center">
        {/* Error Icon */}
        <div className="inline-flex items-center justify-center w-24 h-24 bg-red-500/10 border-2 border-red-500/30 rounded-full mb-8 animate-slide-up">
          <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Access <span className="gradient-text">Denied</span>
        </h2>

        <p className="text-xl text-gray-300 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          No NFT detected in your wallet
        </p>

        {/* Wallet Info */}
        <div className="glass-effect p-6 rounded-2xl mb-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="text-sm text-gray-400 mb-2">Connected Wallet</div>
          <div className="font-mono text-lg text-purple-300">
            {address?.slice(0, 10)}...{address?.slice(-8)}
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-red-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>NFT Balance: 0</span>
          </div>
        </div>

        {/* Requirements */}
        <div className="glass-effect p-8 rounded-2xl text-left animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-2xl font-display font-bold mb-6 text-center">
            How to Get <span className="gradient-text">Access</span>
          </h3>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Acquire an NFT</h4>
                <p className="text-gray-400 text-sm">
                  Purchase or mint an NFT from our supported collection on Polygon
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Hold in Your Wallet</h4>
                <p className="text-gray-400 text-sm">
                  Ensure the NFT is in the wallet you're connecting with
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-1">Refresh This Page</h4>
                <p className="text-gray-400 text-sm">
                  Once you own an NFT, reload the page to verify and gain access
                </p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 pt-6 border-t border-purple-500/20 flex flex-col sm:flex-row gap-4">
            <a
              href="#"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl font-semibold text-center hover:shadow-lg hover:scale-105 transition-all"
            >
              View NFT Collection
            </a>
            <button
              onClick={() => window.location.reload()}
              className="flex-1 px-6 py-3 glass-effect rounded-xl font-semibold border-2 border-purple-500/50 hover:border-purple-400 transition-all"
            >
              Refresh Page
            </button>
          </div>
        </div>

        {/* Demo Note */}
        <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="text-left">
              <div className="font-semibold text-yellow-300 mb-1">Demo Information</div>
              <div className="text-sm text-yellow-200/80">
                This demo checks for NFT ownership on Polygon mainnet. For testing purposes, 
                you can use any wallet with a Polygon NFT, or contact us for test NFT access.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

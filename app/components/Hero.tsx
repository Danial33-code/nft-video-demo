'use client';

export default function Hero() {
  return (
    <section className="px-6 py-20 animate-fade-in">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-8 animate-slide-up">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium text-purple-300">Web3 • NFT-Gated • Polygon</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl font-display font-black mb-6 leading-tight animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Premium Content
          <br />
          <span className="gradient-text">Unlocked by NFTs</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Access exclusive video content with your NFT collection. 
          Secure, decentralized, and built on Polygon for lightning-fast verification.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="glass-effect px-8 py-4 rounded-xl border-2 border-purple-500/50 hover:border-purple-400 transition-all hover:scale-105 cursor-pointer">
            <p className="text-sm text-gray-400 mb-1">Connect wallet to unlock</p>
            <p className="text-2xl font-display font-bold gradient-text">Premium Videos</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">100%</div>
            <div className="text-sm text-gray-400">On-Chain Verified</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">&lt;1s</div>
            <div className="text-sm text-gray-400">Access Check</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-display font-bold gradient-text mb-2">Secure</div>
            <div className="text-sm text-gray-400">Backend Gated</div>
          </div>
        </div>
      </div>
    </section>
  );
}

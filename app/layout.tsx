import type { Metadata } from 'next';
import './globals.css';
import { Web3Provider } from './providers';

export const metadata: Metadata = {
  title: 'NFT Gated Video Platform - Demo',
  description: 'Token-gated premium content platform with NFT access control',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}

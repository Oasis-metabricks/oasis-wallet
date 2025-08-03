'use client';

import React, { useEffect, useState } from 'react';
import { WalletGrid } from '@/components/wallet/WalletGrid';
import { SendTransactionModal } from '@/components/wallet/SendTransactionModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, TrendingUp, Activity, Shield, Zap } from 'lucide-react';
import { useWalletStore } from '@/lib/store';
import type { Wallet as WalletType } from '@/lib/types';
import { ProviderType } from '@/lib/types';
import { config } from '@/lib/config';
import { APIStatus } from '@/components/ui/api-status';
import { DebugPanel } from '@/components/ui/debug-panel';
import BackgroundVideo from '@/components/ui/background-video';

export default function HomePage() {
  const { wallets, loadWallets, isLoading, error } = useWalletStore();
  const [selectedWallet, setSelectedWallet] = useState<WalletType | null>(null);

  useEffect(() => {
    // Load wallets from OASIS API
    loadWallets(config.demo.userId);
  }, [loadWallets]);

  // Show mock data if API fails
  const showMockData = error && error.includes('Failed to load wallets');

  const handleSendTransaction = (wallet: WalletType) => {
    setSelectedWallet(wallet);
  };

  const handleImportWallet = () => {
    // TODO: Implement wallet import
    console.log('Import wallet');
  };

  const handleExportWallet = () => {
    // TODO: Implement wallet export
    console.log('Export wallet');
  };

  const handleCreateWallet = () => {
    // TODO: Implement wallet creation
    console.log('Create wallet');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error && !showMockData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="text-red-500 mb-4">
              <Shield className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Error Loading Wallets</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <div className="space-y-2">
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  // Load mock data
                  const mockWallets = {
                    [ProviderType.EthereumOASIS]: [
                      {
                        walletId: '1',
                        avatarId: 'user123',
                        publicKey: '0x1234567890abcdef',
                        walletAddress: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
                        providerType: ProviderType.EthereumOASIS,
                        balance: 2.5,
                        isDefaultWallet: true,
                        createdDate: '2024-01-01',
                        modifiedDate: '2024-01-01',
                        transactions: [],
                      },
                    ],
                    [ProviderType.SolanaOASIS]: [
                      {
                        walletId: '2',
                        avatarId: 'user123',
                        publicKey: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                        walletAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
                        providerType: ProviderType.SolanaOASIS,
                        balance: 15.7,
                        isDefaultWallet: true,
                        createdDate: '2024-01-03',
                        modifiedDate: '2024-01-03',
                        transactions: [],
                      },
                    ],
                  };
                  useWalletStore.getState().setWallets(mockWallets);
                  useWalletStore.getState().setError(null);
                }}
              >
                Use Demo Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Video */}
      <BackgroundVideo />
      
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ top: '10%', left: '20%' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ top: '30%', left: '80%', animationDelay: '1s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ top: '60%', left: '10%', animationDelay: '2s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ top: '80%', left: '70%', animationDelay: '3s' }}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full animate-pulse" style={{ top: '20%', left: '60%', animationDelay: '4s' }}></div>
      </div>

      {/* Header */}
      <header className="relative border-b border-white/10 bg-black/30 backdrop-blur-2xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary/80 rounded-xl flex items-center justify-center cosmic-glow">
                <Wallet className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold cosmic-text">OASIS Wallet</h1>
            </div>
            <div className="flex items-center space-x-3">
              <APIStatus />
              <Badge variant="outline" className="bg-white/10 border-white/20 text-white">v1.0.0</Badge>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="cosmic-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary/60 rounded-xl flex items-center justify-center cosmic-glow">
                  <Wallet className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Total Wallets</p>
                  <p className="text-3xl font-bold cosmic-text">
                    {Object.values(wallets).flat().length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="cosmic-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-400 rounded-xl flex items-center justify-center cosmic-glow">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Total Balance</p>
                  <p className="text-3xl font-bold cosmic-text">
                    ${Object.values(wallets).flat().reduce((sum, w) => sum + w.balance * 1800, 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="cosmic-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-400 rounded-xl flex items-center justify-center cosmic-glow">
                  <Activity className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Networks</p>
                  <p className="text-3xl font-bold cosmic-text">
                    {Object.keys(wallets).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="cosmic-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-xl flex items-center justify-center cosmic-glow">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-300">Active</p>
                  <p className="text-3xl font-bold cosmic-text">
                    {Object.values(wallets).flat().filter(w => w.isDefaultWallet).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Grid */}
        <WalletGrid
          wallets={wallets}
          onSendTransaction={handleSendTransaction}
          onImportWallet={handleImportWallet}
          onExportWallet={handleExportWallet}
          onCreateWallet={handleCreateWallet}
        />

        {/* Debug Panel */}
        <DebugPanel className="mt-8" />

        {/* Send Transaction Modal */}
        {selectedWallet && (
          <SendTransactionModal
            wallet={selectedWallet}
            onClose={() => setSelectedWallet(null)}
          />
        )}
      </main>
    </div>
  );
} 
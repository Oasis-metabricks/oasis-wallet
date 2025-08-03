import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Wallet, Transaction, WalletTransactionRequest, WalletImportRequest, ProviderType, User, WalletStore } from './types';
import { oasisWalletAPI } from './api';

export const useWalletStore = create<WalletStore>()(
  persist(
    (set, get) => ({
      user: null,
      wallets: {} as Record<ProviderType, Wallet[]>,
      selectedWallet: null,
      transactions: [],
      isLoading: false,
      error: null,

      // Actions
      setUser: (user: User) => set({ user }),
      setWallets: (wallets: Record<ProviderType, Wallet[]>) => set({ wallets }),
      setSelectedWallet: (wallet: Wallet | null) => set({ selectedWallet: wallet }),
      setTransactions: (transactions: Transaction[]) => set({ transactions }),
      setLoading: (loading: boolean) => set({ isLoading: loading }),
      setError: (error: string | null) => set({ error }),

      // Wallet operations
      loadWallets: async (userId: string) => {
        set({ isLoading: true, error: null });
        try {
          const result = await oasisWalletAPI.loadWalletsById(userId);
          
          if (result.isError) {
            set({ error: result.message, isLoading: false });
            return;
          }

          set({ wallets: result.result || {}, isLoading: false });
        } catch (error) {
          set({ error: 'Failed to load wallets', isLoading: false });
        }
      },

      sendTransaction: async (request: WalletTransactionRequest) => {
        set({ isLoading: true, error: null });
        try {
          const result = await oasisWalletAPI.sendToken(request);
          
          if (result.isError) {
            set({ error: result.message, isLoading: false });
            return;
          }

          // Add transaction to list
          const newTransaction = result.result;
          if (newTransaction) {
            set(state => ({
              transactions: [newTransaction, ...state.transactions],
              isLoading: false
            }));
          } else {
            set({ isLoading: false });
          }
        } catch (error) {
          set({ error: 'Failed to send transaction', isLoading: false });
        }
      },

      importWallet: async (request: WalletImportRequest) => {
        set({ isLoading: true, error: null });
        try {
          const { user } = get();
          if (!user) {
            set({ error: 'No user found', isLoading: false });
            return;
          }

          const result = await oasisWalletAPI.importWalletByPrivateKeyById(user.id, request);
          
          if (result.isError) {
            set({ error: result.message, isLoading: false });
            return;
          }

          // Reload wallets after import
          await get().loadWallets(user.id);
          set({ isLoading: false });
        } catch (error) {
          set({ error: 'Failed to import wallet', isLoading: false });
        }
      },

      setDefaultWallet: async (walletId: string, providerType: ProviderType) => {
        set({ isLoading: true, error: null });
        try {
          const { user } = get();
          if (!user) {
            set({ error: 'No user found', isLoading: false });
            return;
          }

          const result = await oasisWalletAPI.setDefaultWalletById(user.id, walletId, providerType);
          
          if (result.isError) {
            set({ error: result.message, isLoading: false });
            return;
          }

          // Reload wallets after setting default
          await get().loadWallets(user.id);
          set({ isLoading: false });
        } catch (error) {
          set({ error: 'Failed to set default wallet', isLoading: false });
        }
      },
    }),
    {
      name: 'oasis-wallet-storage',
      partialize: (state) => ({
        user: state.user,
        selectedWallet: state.selectedWallet,
        transactions: state.transactions,
      }),
    }
  )
); 
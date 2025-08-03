import type { 
  Wallet, 
  Transaction, 
  WalletTransactionRequest, 
  WalletImportRequest, 
  WalletSecretPhraseImportRequest,
  WalletJsonImportRequest,
  ProviderType,
  OASISResult 
} from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_OASIS_API_URL || 'http://localhost:5000';

class OASISWalletAPI {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<OASISResult<T>> {
    try {
      const url = `${this.baseUrl}/api/wallet/${endpoint}`;
      console.log('Making API request to:', url);
      
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...options.headers,
        },
        mode: 'cors',
        ...options,
      });

      console.log('API response status:', response.status);
      console.log('API response headers:', response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const data = await response.json();
      console.log('API response data:', data);
      return data as OASISResult<T>;
    } catch (error) {
      console.error('API request failed:', error);
      return {
        isError: true,
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        detailedMessage: error instanceof Error ? error.stack : undefined,
      };
    }
  }

  // Load wallets by different identifiers
  async loadWalletsById(avatarId: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<Record<ProviderType, Wallet[]>>(`load_wallets_by_id/${avatarId}${params}`);
  }

  async loadWalletsByUsername(username: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<Record<ProviderType, Wallet[]>>(`load_wallets_by_username/${username}${params}`);
  }

  async loadWalletsByEmail(email: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<Record<ProviderType, Wallet[]>>(`load_wallets_by_email/${email}${params}`);
  }

  // Send transaction
  async sendToken(request: WalletTransactionRequest): Promise<OASISResult<Transaction>> {
    return this.request<Transaction>('send_token', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  // Import wallets
  async importWalletBySecretPhrase(request: WalletSecretPhraseImportRequest): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>('import_wallet_secret_phrase', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByJson(request: WalletJsonImportRequest): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>('import_wallet_json', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPrivateKeyById(avatarId: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_private_key_by_id/${avatarId}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPrivateKeyByUsername(username: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_private_key_by_username/${username}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPrivateKeyByEmail(email: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_private_key_by_email/${email}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPublicKeyById(avatarId: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_public_key_by_id/${avatarId}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPublicKeyByUsername(username: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_public_key_by_username/${username}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async importWalletByPublicKeyByEmail(email: string, request: WalletImportRequest): Promise<OASISResult<string>> {
    return this.request<string>(`import_wallet_public_key_by_email/${email}`, {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  // Default wallet operations
  async getDefaultWalletById(avatarId: string, providerType: ProviderType): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>(`default_wallet_by_id/${avatarId}?providerType=${providerType}`);
  }

  async getDefaultWalletByUsername(username: string, providerType: ProviderType): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>(`default_wallet_by_username/${username}?providerType=${providerType}`);
  }

  async getDefaultWalletByEmail(email: string, providerType: ProviderType): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>(`default_wallet_by_email/${email}?providerType=${providerType}`);
  }

  async setDefaultWalletById(avatarId: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>> {
    return this.request<boolean>(`set_default_wallet_by_id/${avatarId}/${walletId}?providerType=${providerType}`, {
      method: 'POST',
    });
  }

  async setDefaultWalletByUsername(username: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>> {
    return this.request<boolean>(`set_default_wallet_by_username/${username}/${walletId}?providerType=${providerType}`, {
      method: 'POST',
    });
  }

  async setDefaultWalletByEmail(email: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>> {
    return this.request<boolean>(`set_default_wallet_by_email/${email}/${walletId}?providerType=${providerType}`, {
      method: 'POST',
    });
  }

  // Get wallet by public key
  async getWalletByPublicKey(providerKey: string, providerType: ProviderType): Promise<OASISResult<Wallet>> {
    return this.request<Wallet>(`wallet_by_public_key/${providerKey}?providerType=${providerType}`);
  }

  // Clear cache
  async clearCache(): Promise<OASISResult<boolean>> {
    return this.request<boolean>('clear_cache', {
      method: 'POST',
    });
  }

  // Save wallets
  async saveWalletsById(avatarId: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<boolean>(`save_wallets_by_id/${avatarId}${params}`, {
      method: 'POST',
      body: JSON.stringify(wallets),
    });
  }

  async saveWalletsByUsername(username: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<boolean>(`save_wallets_by_username/${username}${params}`, {
      method: 'POST',
      body: JSON.stringify(wallets),
    });
  }

  async saveWalletsByEmail(email: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>> {
    const params = providerType ? `?providerType=${providerType}` : '';
    return this.request<boolean>(`save_wallets_by_email/${email}${params}`, {
      method: 'POST',
      body: JSON.stringify(wallets),
    });
  }
}

// Create and export a singleton instance
export const oasisWalletAPI = new OASISWalletAPI(); 
export interface Wallet {
  walletId: string;
  avatarId: string;
  privateKey?: string;
  publicKey: string;
  walletAddress: string;
  secretRecoveryPhrase?: string;
  transactions: Transaction[];
  providerType: ProviderType;
  balance: number;
  isDefaultWallet: boolean;
  createdDate: string;
  modifiedDate: string;
}

export interface Transaction {
  transactionId: string;
  fromWalletAddress: string;
  toWalletAddress: string;
  fromProviderType: ProviderType;
  toProviderType: ProviderType;
  amount: number;
  memoText?: string;
  transactionHash?: string;
  blockHash?: string;
  blockNumber?: number;
  gasUsed?: number;
  gasPrice?: number;
  gasLimit?: number;
  nonce?: string;
  transactionDate: string;
  isSuccessful: boolean;
  errorMessage?: string;
  contractAddress?: string;
  tokenSymbol?: string;
  tokenDecimals?: number;
  networkName?: string;
  networkChainId?: string;
}

export interface WalletTransactionRequest {
  fromWalletAddress: string;
  toWalletAddress: string;
  fromProviderType: ProviderType;
  toProviderType: ProviderType;
  amount: number;
  memoText?: string;
}

export interface WalletImportRequest {
  key: string;
  providerToImportTo: ProviderType;
}

export interface WalletSecretPhraseImportRequest {
  secretRecoveryPhrase: string;
}

export interface WalletJsonImportRequest {
  jsonFilePath: string;
}

export interface OASISResult<T> {
  result?: T;
  isError: boolean;
  message: string;
  detailedMessage?: string;
  isLoaded?: boolean;
  isSaved?: boolean;
  warningCount?: number;
  innerMessages?: string[];
}

export interface WalletManager {
  // Transaction Operations
  sendTokenAsync(request: WalletTransactionRequest): Promise<OASISResult<Transaction>>;
  sendToken(request: WalletTransactionRequest): OASISResult<Transaction>;
  
  // Wallet Loading Operations
  loadProviderWalletsForAvatarByIdAsync(id: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>>;
  loadProviderWalletsForAvatarByUsernameAsync(username: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>>;
  loadProviderWalletsForAvatarByEmailAsync(email: string, providerType?: ProviderType): Promise<OASISResult<Record<ProviderType, Wallet[]>>>;
  
  // Wallet Saving Operations
  saveProviderWalletsForAvatarByIdAsync(id: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>>;
  saveProviderWalletsForAvatarByUsernameAsync(username: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>>;
  saveProviderWalletsForAvatarByEmailAsync(email: string, wallets: Record<ProviderType, Wallet[]>, providerType?: ProviderType): Promise<OASISResult<boolean>>;
  
  // Default Wallet Operations
  getAvatarDefaultWalletByIdAsync(avatarId: string, providerType: ProviderType): Promise<OASISResult<Wallet>>;
  getAvatarDefaultWalletByUsernameAsync(username: string, providerType: ProviderType): Promise<OASISResult<Wallet>>;
  getAvatarDefaultWalletByEmailAsync(email: string, providerType: ProviderType): Promise<OASISResult<Wallet>>;
  setAvatarDefaultWalletByIdAsync(avatarId: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>>;
  setAvatarDefaultWalletByUsernameAsync(username: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>>;
  setAvatarDefaultWalletByEmailAsync(email: string, walletId: string, providerType: ProviderType): Promise<OASISResult<boolean>>;
  
  // Wallet Import Operations
  importWalletUsingSecretPhase(phase: string): OASISResult<Wallet>;
  importWalletUsingJSONFile(pathToJSONFile: string): OASISResult<Wallet>;
  importWalletUsingPrivateKeyById(avatarId: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  importWalletUsingPrivateKeyByUsername(username: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  importWalletUsingPrivateKeyByEmail(email: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  importWalletUsingPublicKeyById(avatarId: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  importWalletUsingPublicKeyByUsername(username: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  importWalletUsingPublicKeyByEmail(email: string, key: string, providerToImportTo: ProviderType): OASISResult<string>;
  
  // Utility Operations
  copyProviderWallets(wallets: Record<ProviderType, Wallet[]>): Record<ProviderType, Wallet[]>;
  getWalletThatPublicKeyBelongsTo(providerKey: string, providerType: ProviderType): OASISResult<Wallet>;
  clearCache(): OASISResult<boolean>;
}

export enum ProviderType {
  None = "None",
  All = "All",
  Default = "Default",
  SolanaOASIS = "SolanaOASIS",
  ArbitrumOASIS = "ArbitrumOASIS",
  EthereumOASIS = "EthereumOASIS",
  PolygonOASIS = "PolygonOASIS",
  EOSIOOASIS = "EOSIOOASIS",
  TelosOASIS = "TelosOASIS",
  SEEDSOASIS = "SEEDSOASIS",
  LoomOASIS = "LoomOASIS",
  TONOASIS = "TONOASIS",
  StellarOASIS = "StellarOASIS",
  BlockStackOASIS = "BlockStackOASIS",
  HashgraphOASIS = "HashgraphOASIS",
  ElrondOASIS = "ElrondOASIS",
  TRONOASIS = "TRONOASIS",
  CosmosBlockChainOASIS = "CosmosBlockChainOASIS",
  RootstockOASIS = "RootstockOASIS",
  ChainLinkOASIS = "ChainLinkOASIS",
  IPFSOASIS = "IPFSOASIS",
  PinataOASIS = "PinataOASIS",
  HoloOASIS = "HoloOASIS",
  MongoDBOASIS = "MongoDBOASIS",
  Neo4jOASIS = "Neo4jOASIS",
  SQLLiteDBOASIS = "SQLLiteDBOASIS",
  SQLServerDBOASIS = "SQLServerDBOASIS",
  OracleDBOASIS = "OracleDBOASIS",
  GoogleCloudOASIS = "GoogleCloudOASIS",
  AzureStorageOASIS = "AzureStorageOASIS",
  AzureCosmosDBOASIS = "AzureCosmosDBOASIS",
  AWSOASIS = "AWSOASIS",
  UrbitOASIS = "UrbitOASIS",
  ThreeFoldOASIS = "ThreeFoldOASIS",
  PLANOASIS = "PLANOASIS",
  HoloWebOASIS = "HoloWebOASIS",
  SOLIDOASIS = "SOLIDOASIS",
  ActivityPubOASIS = "ActivityPubOASIS",
  ScuttlebuttOASIS = "ScuttlebuttOASIS",
  LocalFileOASIS = "LocalFileOASIS"
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl?: string;
  wallets: Record<ProviderType, Wallet[]>;
  defaultWallets: Record<ProviderType, string>;
  createdDate: string;
  lastLoginDate: string;
}

export interface WalletStore {
  user: User | null;
  wallets: Record<ProviderType, Wallet[]>;
  selectedWallet: Wallet | null;
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setUser: (user: User) => void;
  setWallets: (wallets: Record<ProviderType, Wallet[]>) => void;
  setSelectedWallet: (wallet: Wallet | null) => void;
  setTransactions: (transactions: Transaction[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Wallet operations
  loadWallets: (userId: string) => Promise<void>;
  sendTransaction: (request: WalletTransactionRequest) => Promise<void>;
  importWallet: (request: WalletImportRequest) => Promise<void>;
  setDefaultWallet: (walletId: string, providerType: ProviderType) => Promise<void>;
} 
'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { BrowserProvider, JsonRpcSigner, formatEther, parseEther } from 'ethers';

interface WalletContextType {
  address: string | null;
  balance: string | null;
  isConnected: boolean;
  isLoading: boolean;
  provider: BrowserProvider | null;
  signer: JsonRpcSigner | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  sendTransaction: (to: string, amount: string) => Promise<string | null>;
  refreshBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null);

  useEffect(() => {
    // Check if wallet was previously connected
    if (typeof window !== 'undefined') {
      const storedAddress = localStorage.getItem('wallet_address');
      if (storedAddress && (window as any).ethereum) {
        checkConnection();
      }
    }
  }, []);

  const checkConnection = async () => {
    if (typeof window !== 'undefined' && (window as any).ethereum) {
      try {
        const provider = new BrowserProvider((window as any).ethereum);
        const accounts = await provider.listAccounts();
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          setProvider(provider);
          setSigner(signer);
          setAddress(address);
          setIsConnected(true);
          localStorage.setItem('wallet_address', address);
          await loadBalance(provider, address);
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const loadBalance = async (provider: BrowserProvider, address: string) => {
    try {
      const balance = await provider.getBalance(address);
      setBalance(formatEther(balance));
    } catch (error) {
      console.error('Error loading balance:', error);
    }
  };

  const connectWallet = async () => {
    if (typeof window === 'undefined' || !(window as any).ethereum) {
      alert('Please install MetaMask or another Ethereum wallet extension');
      return;
    }

    setIsLoading(true);
    try {
      const provider = new BrowserProvider((window as any).ethereum);
      
      // Request account access
      await provider.send('eth_requestAccounts', []);
      
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      setProvider(provider);
      setSigner(signer);
      setAddress(address);
      setIsConnected(true);
      localStorage.setItem('wallet_address', address);
      localStorage.setItem('wallet_connected', 'true');
      
      await loadBalance(provider, address);

      // Listen for account changes
      (window as any).ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          checkConnection();
        }
      });

      // Listen for chain changes
      (window as any).ethereum.on('chainChanged', () => {
        checkConnection();
      });
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      alert(error.message || 'Failed to connect wallet');
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setAddress(null);
    setBalance(null);
    setIsConnected(false);
    setProvider(null);
    setSigner(null);
    localStorage.removeItem('wallet_address');
    localStorage.removeItem('wallet_connected');
  };

  const sendTransaction = async (to: string, amount: string): Promise<string | null> => {
    if (!signer || !isConnected) {
      alert('Please connect your wallet first');
      return null;
    }

    try {
      const tx = await signer.sendTransaction({
        to,
        value: parseEther(amount),
      });

      // Wait for transaction to be mined
      await tx.wait();
      
      // Refresh balance
      if (provider && address) {
        await loadBalance(provider, address);
      }

      return tx.hash;
    } catch (error: any) {
      console.error('Error sending transaction:', error);
      alert(error.message || 'Failed to send transaction');
      return null;
    }
  };

  const refreshBalance = async () => {
    if (provider && address) {
      await loadBalance(provider, address);
    }
  };

  return (
    <WalletContext.Provider
      value={{
        address,
        balance,
        isConnected,
        isLoading,
        provider,
        signer,
        connectWallet,
        disconnectWallet,
        sendTransaction,
        refreshBalance,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

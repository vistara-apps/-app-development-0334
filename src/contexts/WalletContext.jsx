import React, { createContext, useContext, useState, useEffect } from 'react'

const WalletContext = createContext()

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const connectWallet = async () => {
    setIsConnecting(true)
    try {
      // Simulate wallet connection for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const mockAddress = "8x9WzNRUmZpEwZp7AknvGE2KxUh3U4cFQQGzGH5v2RnQ"
      setWalletAddress(mockAddress)
      setIsConnected(true)
      
      // Store in localStorage for persistence
      localStorage.setItem('walletConnected', 'true')
      localStorage.setItem('walletAddress', mockAddress)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setWalletAddress(null)
    localStorage.removeItem('walletConnected')
    localStorage.removeItem('walletAddress')
  }

  useEffect(() => {
    // Check if wallet was previously connected
    const wasConnected = localStorage.getItem('walletConnected')
    const savedAddress = localStorage.getItem('walletAddress')
    
    if (wasConnected && savedAddress) {
      setIsConnected(true)
      setWalletAddress(savedAddress)
    }
  }, [])

  const value = {
    isConnected,
    walletAddress,
    isConnecting,
    connectWallet,
    disconnectWallet
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}
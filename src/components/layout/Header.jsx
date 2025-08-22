import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, LogOut } from 'lucide-react'
import { useWallet } from '../../contexts/WalletContext'
import Button from '../ui/Button'

const Header = () => {
  const { isConnected, walletAddress, isConnecting, connectWallet, disconnectWallet } = useWallet()

  const truncateAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }

  return (
    <motion.header 
      className="border-b border-muted/10 bg-surface/50 backdrop-blur-sm sticky top-0 z-40"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <motion.div 
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            Solana Presale Pro
          </motion.div>
        </div>
        
        <div className="flex items-center space-x-4">
          {isConnected ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-lg px-3 py-2">
                <Wallet className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{truncateAddress(walletAddress)}</span>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={disconnectWallet}
                className="!p-2"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <Button
              variant="primary"
              onClick={connectWallet}
              disabled={isConnecting}
              className="flex items-center space-x-2"
            >
              <Wallet className="w-4 h-4" />
              <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            </Button>
          )}
        </div>
      </div>
    </motion.header>
  )
}

export default Header
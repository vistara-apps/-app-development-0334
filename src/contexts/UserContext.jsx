import React, { createContext, useContext, useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'

const UserContext = createContext()

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export function UserProvider({ children }) {
  const { publicKey, connected } = useWallet()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const createUserProfile = async (walletAddress) => {
    // Simulate user creation with localStorage
    const userData = {
      userId: Date.now().toString(),
      walletAddress,
      referralCode: generateReferralCode(),
      leaderboardScore: 0,
      spinAttempts: 1, // Start with 1 free spin
      earnedNFTs: [],
      stakingHistory: [],
      joinedAt: new Date().toISOString(),
      lastSpinDate: null,
      totalReferrals: 0,
      totalContributed: 0
    }
    
    localStorage.setItem(`user_${walletAddress}`, JSON.stringify(userData))
    return userData
  }

  const loadUserProfile = async (walletAddress) => {
    const stored = localStorage.getItem(`user_${walletAddress}`)
    if (stored) {
      return JSON.parse(stored)
    }
    return await createUserProfile(walletAddress)
  }

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    if (user?.walletAddress) {
      localStorage.setItem(`user_${user.walletAddress}`, JSON.stringify(updatedUser))
    }
  }

  const generateReferralCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase()
  }

  const incrementSpinAttempts = () => {
    updateUser({ spinAttempts: user.spinAttempts + 1 })
  }

  const useSpinAttempt = () => {
    if (user.spinAttempts > 0) {
      updateUser({ 
        spinAttempts: user.spinAttempts - 1,
        lastSpinDate: new Date().toISOString()
      })
      return true
    }
    return false
  }

  const addNFTBadge = (badge) => {
    const updatedNFTs = [...user.earnedNFTs, badge]
    updateUser({ earnedNFTs: updatedNFTs })
  }

  const updateLeaderboardScore = (points) => {
    updateUser({ leaderboardScore: user.leaderboardScore + points })
  }

  useEffect(() => {
    if (connected && publicKey) {
      setLoading(true)
      loadUserProfile(publicKey.toString())
        .then(setUser)
        .finally(() => setLoading(false))
    } else {
      setUser(null)
    }
  }, [connected, publicKey])

  const value = {
    user,
    loading,
    connected,
    updateUser,
    incrementSpinAttempts,
    useSpinAttempt,
    addNFTBadge,
    updateLeaderboardScore
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}
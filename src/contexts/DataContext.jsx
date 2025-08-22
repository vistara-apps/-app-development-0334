import React, { createContext, useContext, useState, useEffect } from 'react'
import { useWallet } from './WalletContext'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const { isConnected, walletAddress } = useWallet()
  const [userData, setUserData] = useState(null)
  const [presaleData, setPresaleData] = useState(null)
  const [leaderboardData, setLeaderboardData] = useState([])
  const [loading, setLoading] = useState(false)

  // Initialize mock data
  useEffect(() => {
    if (isConnected && walletAddress) {
      initializeUserData()
      initializePresaleData()
      initializeLeaderboard()
    }
  }, [isConnected, walletAddress])

  const initializeUserData = () => {
    const existingData = localStorage.getItem(`userData_${walletAddress}`)
    
    if (existingData) {
      setUserData(JSON.parse(existingData))
    } else {
      const newUserData = {
        userId: walletAddress,
        walletAddress,
        referralCode: generateReferralCode(),
        leaderboardScore: 0,
        spinAttempts: 1,
        earnedNFTs: [],
        stakingHistory: [],
        joinedAt: new Date().toISOString(),
        totalContributed: 0,
        referrals: 0
      }
      setUserData(newUserData)
      saveUserData(newUserData)
    }
  }

  const initializePresaleData = () => {
    const mockPresale = {
      presaleId: "presale_001",
      tokenSymbol: "SPP",
      tokenContractAddress: "7x8vAwNRUmZpEwZp7AknvGE2KxUh3U4cFQQGzGH5v2RnQ",
      startDate: new Date('2024-02-01').toISOString(),
      endDate: new Date('2024-03-01').toISOString(),
      softCap: 500000,
      hardCap: 2000000,
      tokenPrice: 0.1,
      totalTokensForSale: 20000000,
      raisedAmountUSD: 847563,
      distributionType: "immediate",
      stakingTiersConfig: [
        { tierId: 1, name: "Bronze", minStakeAmount: 100, bonusPercentage: 5, rewardToken: "SPP" },
        { tierId: 2, name: "Silver", minStakeAmount: 500, bonusPercentage: 10, rewardToken: "SPP" },
        { tierId: 3, name: "Gold", minStakeAmount: 1000, bonusPercentage: 20, rewardToken: "SPP" },
        { tierId: 4, name: "Diamond", minStakeAmount: 5000, bonusPercentage: 35, rewardToken: "SPP" }
      ]
    }
    setPresaleData(mockPresale)
  }

  const initializeLeaderboard = () => {
    const mockLeaderboard = [
      { userId: "user1", walletAddress: "8x9WzNRUmZpEwZp7AknvGE2KxUh3U4cFQQGzGH5v2RnQ", leaderboardScore: 1250, referrals: 15, totalContributed: 5000 },
      { userId: "user2", walletAddress: "9y0XbORVnAqFxAq8BlowHF3LyVi4V5dGRRHaGI6w3SoR", leaderboardScore: 980, referrals: 12, totalContributed: 3500 },
      { userId: "user3", walletAddress: "AaBcDeFgHiJkLmNoPqRsTuVwXyZ123456789AbCdEf", leaderboardScore: 875, referrals: 8, totalContributed: 4200 },
      { userId: "user4", walletAddress: "BbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVv", leaderboardScore: 720, referrals: 6, totalContributed: 2800 },
      { userId: "user5", walletAddress: "CcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWw", leaderboardScore: 650, referrals: 4, totalContributed: 2100 }
    ]
    setLeaderboardData(mockLeaderboard)
  }

  const generateReferralCode = () => {
    return 'SPP_' + Math.random().toString(36).substring(2, 8).toUpperCase()
  }

  const saveUserData = (data) => {
    localStorage.setItem(`userData_${walletAddress}`, JSON.stringify(data))
  }

  const updateUserData = (updates) => {
    const newData = { ...userData, ...updates }
    setUserData(newData)
    saveUserData(newData)
  }

  const performSpin = async () => {
    if (!userData || userData.spinAttempts <= 0) return null
    
    setLoading(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const spinResults = [
      { type: 'tokens', amount: 50, label: '50 Bonus Tokens' },
      { type: 'tokens', amount: 100, label: '100 Bonus Tokens' },
      { type: 'nft', amount: 1, label: 'Exclusive NFT Badge' },
      { type: 'discount', amount: 10, label: '10% Discount' },
      { type: 'access', amount: 1, label: 'Early Access' },
      { type: 'tickets', amount: 5, label: '5 Raffle Tickets' }
    ]
    
    const randomResult = spinResults[Math.floor(Math.random() * spinResults.length)]
    
    const spinEntry = {
      spinId: Date.now().toString(),
      userId: userData.userId,
      timestamp: new Date().toISOString(),
      result: randomResult.label,
      rewardType: randomResult.type,
      rewardAmount: randomResult.amount
    }
    
    // Update user data
    const scoreIncrease = randomResult.type === 'nft' ? 200 : randomResult.amount
    updateUserData({
      spinAttempts: userData.spinAttempts - 1,
      leaderboardScore: userData.leaderboardScore + scoreIncrease
    })
    
    setLoading(false)
    return spinEntry
  }

  const contributeToPresale = async (amount, token) => {
    if (!userData || !presaleData) return false
    
    setLoading(true)
    
    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const contribution = amount * (token === 'USDC' ? 1 : 2400) // Mock SOL price
    
    // Update presale data
    const newRaised = presaleData.raisedAmountUSD + contribution
    setPresaleData(prev => ({
      ...prev,
      raisedAmountUSD: newRaised
    }))
    
    // Update user data
    const scoreIncrease = Math.floor(contribution / 10) // 1 point per $10 contributed
    updateUserData({
      totalContributed: userData.totalContributed + contribution,
      leaderboardScore: userData.leaderboardScore + scoreIncrease
    })
    
    setLoading(false)
    return true
  }

  const value = {
    userData,
    presaleData,
    leaderboardData,
    loading,
    updateUserData,
    performSpin,
    contributeToPresale
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}
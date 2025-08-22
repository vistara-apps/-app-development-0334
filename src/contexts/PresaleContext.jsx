import React, { createContext, useContext, useState, useEffect } from 'react'

const PresaleContext = createContext()

export function usePresale() {
  const context = useContext(PresaleContext)
  if (!context) {
    throw new Error('usePresale must be used within a PresaleProvider')
  }
  return context
}

export function PresaleProvider({ children }) {
  const [presaleData, setPresaleData] = useState({
    presaleId: 'SPRO_001',
    tokenSymbol: 'SPRO',
    tokenContractAddress: 'SPROxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-02-15'),
    softCap: 500000,
    hardCap: 2000000,
    tokenPrice: 0.1,
    totalTokensForSale: 20000000,
    raisedAmountUSD: 1250000,
    distributionType: 'vesting',
    stakingTiersConfig: [
      { tierId: 1, name: 'Bronze', minStakeAmount: 100, bonusPercentage: 5, rewardToken: 'SPRO' },
      { tierId: 2, name: 'Silver', minStakeAmount: 500, bonusPercentage: 10, rewardToken: 'SPRO' },
      { tierId: 3, name: 'Gold', minStakeAmount: 1000, bonusPercentage: 15, rewardToken: 'SPRO' },
      { tierId: 4, name: 'Platinum', minStakeAmount: 5000, bonusPercentage: 25, rewardToken: 'SPRO' }
    ]
  })

  const [contributions, setContributions] = useState([])

  const getProgressPercentage = () => {
    return (presaleData.raisedAmountUSD / presaleData.hardCap) * 100
  }

  const getDaysRemaining = () => {
    const now = new Date()
    const end = new Date(presaleData.endDate)
    const timeDiff = end.getTime() - now.getTime()
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))
    return Math.max(0, daysDiff)
  }

  const addContribution = (contribution) => {
    const newContribution = {
      id: Date.now().toString(),
      ...contribution,
      timestamp: new Date().toISOString()
    }
    setContributions(prev => [...prev, newContribution])
    
    // Update raised amount
    setPresaleData(prev => ({
      ...prev,
      raisedAmountUSD: prev.raisedAmountUSD + contribution.amountUSD
    }))
  }

  const getStakingTier = (stakedAmount) => {
    return presaleData.stakingTiersConfig
      .reverse()
      .find(tier => stakedAmount >= tier.minStakeAmount) || presaleData.stakingTiersConfig[0]
  }

  const value = {
    presaleData,
    contributions,
    getProgressPercentage,
    getDaysRemaining,
    addContribution,
    getStakingTier
  }

  return (
    <PresaleContext.Provider value={value}>
      {children}
    </PresaleContext.Provider>
  )
}
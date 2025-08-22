import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { usePresale } from '../contexts/PresaleContext'
import { useUser } from '../contexts/UserContext'
import { 
  Layers, 
  TrendingUp, 
  Clock, 
  Coins,
  Star,
  Shield,
  Zap,
  Target
} from 'lucide-react'

export function Staking() {
  const { presaleData, getStakingTier } = usePresale()
  const { user, updateUser } = useUser()
  const [stakeAmount, setStakeAmount] = useState('')
  const [isStaking, setIsStaking] = useState(false)
  const [selectedTier, setSelectedTier] = useState(null)

  const userStakedAmount = user?.stakingHistory?.reduce((total, stake) => total + stake.amount, 0) || 0
  const currentTier = getStakingTier(userStakedAmount)

  const handleStake = async () => {
    if (!user || !stakeAmount || isStaking) return

    setIsStaking(true)

    try {
      // Simulate staking transaction
      await new Promise(resolve => setTimeout(resolve, 2000))

      const amount = parseFloat(stakeAmount)
      const newStake = {
        id: Date.now().toString(),
        amount,
        timestamp: new Date().toISOString(),
        tier: selectedTier || currentTier,
        apy: selectedTier?.bonusPercentage || currentTier.bonusPercentage
      }

      // Update user staking history
      const updatedStakingHistory = [...(user.stakingHistory || []), newStake]
      updateUser({ stakingHistory: updatedStakingHistory })

      setStakeAmount('')
      setSelectedTier(null)
      alert(`Successfully staked ${amount} tokens!`)
    } catch (error) {
      alert('Staking failed. Please try again.')
    } finally {
      setIsStaking(false)
    }
  }

  const calculateRewards = (stakedAmount, apy, days = 30) => {
    return (stakedAmount * (apy / 100) * days) / 365
  }

  const tierIcons = {
    Bronze: '🥉',
    Silver: '🥈', 
    Gold: '🥇',
    Platinum: '💎'
  }

  const tierColors = {
    Bronze: 'from-orange-500 to-orange-600',
    Silver: 'from-gray-400 to-gray-500',
    Gold: 'from-yellow-500 to-yellow-600',
    Platinum: 'from-purple-500 to-purple-600'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold flex items-center justify-center space-x-2">
          <Layers className="w-8 h-8 text-primary" />
          <span>Token Staking</span>
        </h1>
        <p className="text-xl text-muted">
          Stake your tokens to unlock exclusive tiers and earn bonus rewards
        </p>
      </motion.div>

      {/* Current Status */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card variant="gradient-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span>Your Staking Status</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${tierColors[currentTier.name]} rounded-full flex items-center justify-center mx-auto mb-2`}>
                    <span className="text-2xl">{tierIcons[currentTier.name]}</span>
                  </div>
                  <p className="font-semibold">{currentTier.name} Tier</p>
                  <p className="text-sm text-muted">Current Level</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">
                    {userStakedAmount.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted">Tokens Staked</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-500">
                    +{currentTier.bonusPercentage}%
                  </p>
                  <p className="text-sm text-muted">Bonus APY</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">
                    {calculateRewards(userStakedAmount, currentTier.bonusPercentage).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted">Monthly Rewards</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Staking Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Coins className="w-5 h-5 text-primary" />
                <span>Stake Tokens</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!user ? (
                <div className="text-center py-8">
                  <p className="text-muted mb-4">Connect your wallet to start staking</p>
                  <Button>Connect Wallet</Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Stake Amount (SPRO)
                      </label>
                      <input
                        type="number"
                        value={stakeAmount}
                        onChange={(e) => setStakeAmount(e.target.value)}
                        placeholder="Enter amount to stake..."
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        min="1"
                        step="1"
                      />
                    </div>
                    
                    {stakeAmount && (
                      <div className="p-4 bg-surface/50 rounded-lg space-y-2">
                        <p className="text-sm text-muted">Estimated rewards (30 days):</p>
                        <p className="text-2xl font-bold text-green-500">
                          +{calculateRewards(parseFloat(stakeAmount), currentTier.bonusPercentage).toFixed(2)} SPRO
                        </p>
                        <p className="text-sm text-accent">
                          APY: {currentTier.bonusPercentage}%
                        </p>
                      </div>
                    )}
                  </div>

                  <Button
                    size="lg"
                    onClick={handleStake}
                    disabled={!stakeAmount || parseFloat(stakeAmount) < 1}
                    loading={isStaking}
                    className="w-full"
                  >
                    {isStaking ? 'Staking...' : 'Stake Tokens'}
                  </Button>

                  <div className="text-xs text-muted space-y-1">
                    <p>• Minimum stake: 1 SPRO</p>
                    <p>• Rewards calculated daily</p>
                    <p>• Unstaking period: 7 days</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Staking History */}
        {user && user.stakingHistory && user.stakingHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-accent" />
                  <span>Staking History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {user.stakingHistory.slice(0, 10).map((stake) => (
                    <div key={stake.id} className="p-3 bg-surface/30 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{stake.amount} SPRO</p>
                          <p className="text-sm text-muted">
                            {new Date(stake.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-green-500">+{stake.apy}% APY</p>
                          <p className="text-xs text-muted">{stake.tier.name}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Staking Tiers */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-primary" />
              <span>Staking Tiers</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {presaleData.stakingTiersConfig.map((tier, index) => {
                const isCurrentTier = currentTier.tierId === tier.tierId
                const isUnlocked = userStakedAmount >= tier.minStakeAmount
                
                return (
                  <motion.div
                    key={tier.tierId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className={`p-6 rounded-lg border-2 transition-all ${
                      isCurrentTier 
                        ? 'border-primary bg-primary/5' 
                        : isUnlocked
                        ? 'border-green-500/50 bg-green-500/5'
                        : 'border-border bg-surface/30'
                    }`}
                  >
                    <div className="text-center space-y-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${tierColors[tier.name]} rounded-full flex items-center justify-center mx-auto`}>
                        <span className="text-2xl">{tierIcons[tier.name]}</span>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-bold">{tier.name}</h3>
                        <p className="text-sm text-muted">Tier {tier.tierId}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-primary">+{tier.bonusPercentage}%</p>
                          <p className="text-xs text-muted">Bonus APY</p>
                        </div>
                        
                        <div className="text-center">
                          <p className="font-semibold">{tier.minStakeAmount.toLocaleString()}</p>
                          <p className="text-xs text-muted">Min. Stake</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        {isCurrentTier && (
                          <div className="flex items-center justify-center space-x-1 text-primary">
                            <Star className="w-4 h-4" />
                            <span className="text-sm font-medium">Current Tier</span>
                          </div>
                        )}
                        {isUnlocked && !isCurrentTier && (
                          <div className="flex items-center justify-center space-x-1 text-green-500">
                            <Shield className="w-4 h-4" />
                            <span className="text-sm font-medium">Unlocked</span>
                          </div>
                        )}
                        {!isUnlocked && (
                          <div className="text-center">
                            <p className="text-xs text-muted">
                              Stake {(tier.minStakeAmount - userStakedAmount).toLocaleString()} more to unlock
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Benefits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>Staking Benefits</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <h3 className="font-semibold">Higher APY</h3>
                <p className="text-sm text-muted">Earn up to 25% bonus APY</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Star className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <h3 className="font-semibold">Priority Access</h3>
                <p className="text-sm text-muted">Early access to new features</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Shield className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h3 className="font-semibold">Governance Rights</h3>
                <p className="text-sm text-muted">Vote on platform decisions</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Coins className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <h3 className="font-semibold">Exclusive NFTs</h3>
                <p className="text-sm text-muted">Tier-based NFT rewards</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { ProgressBar } from '../components/ui/ProgressBar'
import { usePresale } from '../contexts/PresaleContext'
import { useUser } from '../contexts/UserContext'
import { 
  Coins, 
  TrendingUp, 
  Clock, 
  Users,
  Shield,
  Zap,
  Star,
  Target
} from 'lucide-react'

export function Presale() {
  const { presaleData, getProgressPercentage, getDaysRemaining, addContribution, getStakingTier } = usePresale()
  const { user, updateUser, updateLeaderboardScore } = useUser()
  const [contributionAmount, setContributionAmount] = useState('')
  const [isContributing, setIsContributing] = useState(false)

  const handleContribution = async () => {
    if (!user || !contributionAmount || isContributing) return

    setIsContributing(true)

    try {
      // Simulate transaction delay
      await new Promise(resolve => setTimeout(resolve, 2000))

      const amountUSD = parseFloat(contributionAmount)
      const tokenAmount = amountUSD / presaleData.tokenPrice

      // Add contribution
      addContribution({
        userId: user.userId,
        walletAddress: user.walletAddress,
        amountUSD,
        tokenAmount,
        tokenSymbol: 'USDC'
      })

      // Update user stats
      updateUser({
        totalContributed: user.totalContributed + amountUSD
      })

      // Award leaderboard points
      updateLeaderboardScore(Math.floor(amountUSD / 10))

      setContributionAmount('')
      alert(`Successfully contributed $${amountUSD}!`)
    } catch (error) {
      alert('Transaction failed. Please try again.')
    } finally {
      setIsContributing(false)
    }
  }

  const userTier = user ? getStakingTier(user.totalContributed) : null

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold">
          {presaleData.tokenSymbol} Token Presale
        </h1>
        <p className="text-xl text-muted">
          Join the revolution with early access to {presaleData.tokenSymbol} tokens
        </p>
      </motion.div>

      {/* Live Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card variant="gradient-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span>Live Presale Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <ProgressBar
              value={presaleData.raisedAmountUSD}
              max={presaleData.hardCap}
              animated={true}
              showPercentage={true}
              className="h-4"
            />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-500">
                  ${(presaleData.raisedAmountUSD / 1000000).toFixed(2)}M
                </p>
                <p className="text-sm text-muted">Raised</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">
                  ${(presaleData.hardCap / 1000000).toFixed(1)}M
                </p>
                <p className="text-sm text-muted">Hard Cap</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-500">
                  {getDaysRemaining()}
                </p>
                <p className="text-sm text-muted">Days Left</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">
                  ${presaleData.tokenPrice}
                </p>
                <p className="text-sm text-muted">Token Price</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contribution Form */}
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
                <span>Contribute to Presale</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!user ? (
                <div className="text-center py-8">
                  <p className="text-muted mb-4">Connect your wallet to participate in the presale</p>
                  <Button>Connect Wallet</Button>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Contribution Amount (USD)
                      </label>
                      <input
                        type="number"
                        value={contributionAmount}
                        onChange={(e) => setContributionAmount(e.target.value)}
                        placeholder="Enter amount..."
                        className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        min="1"
                        step="1"
                      />
                    </div>
                    
                    {contributionAmount && (
                      <div className="p-4 bg-surface/50 rounded-lg">
                        <p className="text-sm text-muted mb-2">You will receive:</p>
                        <p className="text-2xl font-bold text-primary">
                          {(parseFloat(contributionAmount) / presaleData.tokenPrice).toLocaleString()} {presaleData.tokenSymbol}
                        </p>
                        {userTier && (
                          <p className="text-sm text-accent mt-1">
                            + {userTier.bonusPercentage}% bonus from {userTier.name} tier
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <Button
                    size="lg"
                    onClick={handleContribution}
                    disabled={!contributionAmount || parseFloat(contributionAmount) < 1}
                    loading={isContributing}
                    className="w-full"
                  >
                    {isContributing ? 'Processing...' : 'Contribute Now'}
                  </Button>

                  <div className="text-xs text-muted space-y-1">
                    <p>• Minimum contribution: $1 USD</p>
                    <p>• Accepted tokens: USDC, SOL</p>
                    <p>• Token distribution: 30 days after presale ends</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          {/* User Tier */}
          {user && userTier && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>Your Tier</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${
                    userTier.name === 'Bronze' ? 'from-orange-500 to-orange-600' :
                    userTier.name === 'Silver' ? 'from-gray-400 to-gray-500' :
                    userTier.name === 'Gold' ? 'from-yellow-500 to-yellow-600' :
                    'from-purple-500 to-purple-600'
                  } flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-white font-bold text-lg">
                      {userTier.name[0]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold">{userTier.name} Tier</h3>
                  <p className="text-2xl font-bold text-primary">+{userTier.bonusPercentage}%</p>
                  <p className="text-sm text-muted">Bonus tokens</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Presale Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-green-500" />
                <span>Presale Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted">Token Symbol:</span>
                <span className="font-semibold">{presaleData.tokenSymbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Total Supply:</span>
                <span className="font-semibold">{presaleData.totalTokensForSale.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Soft Cap:</span>
                <span className="font-semibold">${presaleData.softCap.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Hard Cap:</span>
                <span className="font-semibold">${presaleData.hardCap.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Start Date:</span>
                <span className="font-semibold">
                  {new Date(presaleData.startDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">End Date:</span>
                <span className="font-semibold">
                  {new Date(presaleData.endDate).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-primary" />
                <span>Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-green-500" />
                <span className="text-sm">Tiered staking bonuses</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="text-sm">Referral rewards</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-purple-500" />
                <span className="text-sm">NFT badge collection</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span className="text-sm">Vesting schedule</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
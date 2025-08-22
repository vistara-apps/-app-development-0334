import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { SpinWheel } from '../components/SpinWheel'
import { usePresale } from '../contexts/PresaleContext'
import { useUser } from '../contexts/UserContext'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Coins,
  Trophy,
  Star,
  Zap,
  Target
} from 'lucide-react'

export function Dashboard() {
  const { presaleData, getProgressPercentage, getDaysRemaining } = usePresale()
  const { user } = useUser()

  const stats = [
    {
      title: 'Raised Amount',
      value: `$${(presaleData.raisedAmountUSD / 1000000).toFixed(2)}M`,
      subtext: `of $${(presaleData.hardCap / 1000000).toFixed(1)}M goal`,
      icon: TrendingUp,
      color: 'text-green-500'
    },
    {
      title: 'Progress',
      value: `${getProgressPercentage().toFixed(1)}%`,
      subtext: 'of hard cap reached',
      icon: Target,
      color: 'text-primary'
    },
    {
      title: 'Days Remaining',
      value: getDaysRemaining(),
      subtext: 'until presale ends',
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      title: 'Token Price',
      value: `$${presaleData.tokenPrice}`,
      subtext: 'per SPRO token',
      icon: Coins,
      color: 'text-accent'
    }
  ]

  const userStats = user ? [
    {
      title: 'Leaderboard Score',
      value: user.leaderboardScore.toLocaleString(),
      icon: Trophy,
      color: 'text-yellow-500'
    },
    {
      title: 'NFT Badges',
      value: user.earnedNFTs.length,
      icon: Star,
      color: 'text-purple-500'
    },
    {
      title: 'Spin Attempts',
      value: user.spinAttempts,
      icon: Zap,
      color: 'text-blue-500'
    },
    {
      title: 'Total Referrals',
      value: user.totalReferrals,
      icon: Users,
      color: 'text-green-500'
    }
  ] : []

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Solana Presale Pro
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Gamify Your Token Launch. Boost Engagement. Drive Sales.
        </p>
        {user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-lg"
          >
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">
              Welcome back, {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
            </span>
          </motion.div>
        )}
      </motion.div>

      {/* Presale Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted">{stat.subtext}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Presale Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressBar
              value={presaleData.raisedAmountUSD}
              max={presaleData.hardCap}
              animated={true}
              showPercentage={true}
              label={`$${presaleData.raisedAmountUSD.toLocaleString()} / $${presaleData.hardCap.toLocaleString()}`}
            />
          </CardContent>
        </Card>
      </motion.div>

      {/* User Stats & Spin Wheel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User Stats */}
        {user && (
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Your Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {userStats.map((stat, index) => {
                      const Icon = stat.icon
                      return (
                        <div key={stat.title} className="text-center">
                          <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                          <p className="text-2xl font-bold">{stat.value}</p>
                          <p className="text-xs text-muted">{stat.title}</p>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent NFT Badges */}
            {user.earnedNFTs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-purple-500" />
                      <span>Recent NFT Badges</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {user.earnedNFTs.slice(0, 4).map((nft, index) => (
                        <div key={nft.badgeId} className="nft-badge">
                          <h4 className="font-semibold">{nft.name}</h4>
                          <p className="text-sm text-muted">{nft.description}</p>
                          <p className="text-xs text-muted">
                            {new Date(nft.mintedTimestamp).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        )}

        {/* Spin Wheel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: user ? 0.7 : 0.5 }}
          className={user ? '' : 'lg:col-span-3'}
        >
          <SpinWheel />
        </motion.div>
      </div>

      {/* Quick Actions */}
      {user && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <a
                  href="/presale"
                  className="p-4 rounded-lg bg-primary/10 border border-primary/20 hover:border-primary/40 transition-colors group"
                >
                  <Coins className="w-6 h-6 text-primary mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold">Join Presale</h3>
                  <p className="text-sm text-muted">Contribute to the token sale</p>
                </a>
                <a
                  href="/staking"
                  className="p-4 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/40 transition-colors group"
                >
                  <Target className="w-6 h-6 text-accent mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold">Stake Tokens</h3>
                  <p className="text-sm text-muted">Earn bonus rewards</p>
                </a>
                <a
                  href="/leaderboard"
                  className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 hover:border-yellow-500/40 transition-colors group"
                >
                  <Trophy className="w-6 h-6 text-yellow-500 mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold">View Rankings</h3>
                  <p className="text-sm text-muted">Check your position</p>
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
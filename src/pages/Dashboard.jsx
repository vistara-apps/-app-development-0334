import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  Users, 
  Trophy, 
  Sparkles,
  Coins,
  Clock,
  Target
} from 'lucide-react'
import { useWallet } from '../contexts/WalletContext'
import { useData } from '../contexts/DataContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'

const Dashboard = () => {
  const { isConnected } = useWallet()
  const { userData, presaleData, leaderboardData } = useData()

  if (!isConnected) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div 
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-text">Welcome to Solana Presale Pro</h1>
          <p className="text-xl text-muted max-w-2xl">
            Gamify your token launch with leaderboards, daily spins, and exclusive NFT rewards.
            Connect your wallet to get started.
          </p>
        </motion.div>
      </div>
    )
  }

  const userRank = leaderboardData.findIndex(user => user.walletAddress === userData?.walletAddress) + 1

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold text-text">Dashboard</h1>
        <p className="text-muted">Track your progress and participate in the presale</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted">Your Score</p>
              <p className="text-2xl font-bold text-text">{userData?.leaderboardScore || 0}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted">Rank</p>
              <p className="text-2xl font-bold text-text">
                {userRank > 0 ? `#${userRank}` : '-'}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <Coins className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted">Contributed</p>
              <p className="text-2xl font-bold text-text">
                ${userData?.totalContributed?.toLocaleString() || 0}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <Sparkles className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-muted">Spins Left</p>
              <p className="text-2xl font-bold text-text">{userData?.spinAttempts || 0}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Presale Progress */}
      {presaleData && (
        <Card variant="gradient-border">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text">Presale Progress</h2>
              <div className="flex items-center space-x-2 text-sm text-muted">
                <Clock className="w-4 h-4" />
                <span>Ends March 1, 2024</span>
              </div>
            </div>
            
            <ProgressBar
              value={presaleData.raisedAmountUSD}
              max={presaleData.hardCap}
              label={`$${presaleData.raisedAmountUSD.toLocaleString()} / $${presaleData.hardCap.toLocaleString()}`}
            />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted">Token Price</p>
                <p className="text-lg font-bold text-text">${presaleData.tokenPrice}</p>
              </div>
              <Link to="/presale">
                <Button variant="primary">
                  Participate Now
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:scale-105 transition-transform cursor-pointer">
          <Link to="/daily-spin" className="block">
            <div className="text-center space-y-4">
              <div className="mx-auto p-4 bg-yellow-500/10 rounded-full w-fit">
                <Sparkles className="w-8 h-8 text-yellow-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">Daily Spin</h3>
                <p className="text-sm text-muted">Win tokens, NFTs, and exclusive rewards</p>
              </div>
              <div className="text-sm">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {userData?.spinAttempts || 0} spins available
                </span>
              </div>
            </div>
          </Link>
        </Card>

        <Card className="hover:scale-105 transition-transform cursor-pointer">
          <Link to="/leaderboard" className="block">
            <div className="text-center space-y-4">
              <div className="mx-auto p-4 bg-accent/10 rounded-full w-fit">
                <Trophy className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">Leaderboard</h3>
                <p className="text-sm text-muted">Compete with other participants</p>
              </div>
              <div className="text-sm">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full">
                  Current rank: #{userRank > 0 ? userRank : '-'}
                </span>
              </div>
            </div>
          </Link>
        </Card>

        <Card className="hover:scale-105 transition-transform cursor-pointer">
          <Link to="/presale" className="block">
            <div className="text-center space-y-4">
              <div className="mx-auto p-4 bg-green-500/10 rounded-full w-fit">
                <Target className="w-8 h-8 text-green-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text">Join Presale</h3>
                <p className="text-sm text-muted">Secure your token allocation</p>
              </div>
              <div className="text-sm">
                <span className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full">
                  {((presaleData?.raisedAmountUSD / presaleData?.hardCap) * 100).toFixed(1)}% raised
                </span>
              </div>
            </div>
          </Link>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard
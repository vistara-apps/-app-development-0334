import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { useUser } from '../contexts/UserContext'
import { 
  Trophy, 
  Medal, 
  Award, 
  Crown,
  Users,
  Zap,
  Star,
  TrendingUp
} from 'lucide-react'

// Mock leaderboard data
const generateMockUsers = () => {
  const names = [
    'CryptoWolf', 'DiamondHands', 'MoonShot', 'HODLer', 'TokenMaster',
    'SolanaKing', 'DeFiLord', 'NFTCollector', 'WhaleWatcher', 'CoinHunter'
  ]
  
  return names.map((name, index) => ({
    rank: index + 1,
    username: name,
    walletAddress: `${Math.random().toString(36).substring(2, 8)}...${Math.random().toString(36).substring(2, 6)}`,
    score: Math.floor(Math.random() * 10000) + 1000,
    referrals: Math.floor(Math.random() * 50),
    contribution: Math.floor(Math.random() * 50000) + 1000,
    nftBadges: Math.floor(Math.random() * 10),
    avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${name}`
  }))
}

export function Leaderboard() {
  const { user } = useUser()
  const [leaderboardData, setLeaderboardData] = useState([])
  const [timeFrame, setTimeFrame] = useState('all') // all, weekly, daily
  
  useEffect(() => {
    const mockData = generateMockUsers()
    
    // Add current user to leaderboard if logged in
    if (user) {
      const userEntry = {
        rank: Math.floor(Math.random() * 20) + 1,
        username: `User_${user.walletAddress.slice(-4)}`,
        walletAddress: `${user.walletAddress.slice(0, 6)}...${user.walletAddress.slice(-4)}`,
        score: user.leaderboardScore,
        referrals: user.totalReferrals,
        contribution: user.totalContributed || 0,
        nftBadges: user.earnedNFTs.length,
        avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${user.walletAddress}`,
        isCurrentUser: true
      }
      
      mockData.splice(userEntry.rank - 1, 0, userEntry)
    }
    
    // Sort by score and update ranks
    const sorted = mockData
      .sort((a, b) => b.score - a.score)
      .map((user, index) => ({ ...user, rank: index + 1 }))
    
    setLeaderboardData(sorted.slice(0, 50))
  }, [user])

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-surface flex items-center justify-center text-xs font-bold">
            {rank}
          </div>
        )
    }
  }

  const getRankBadgeColor = (rank) => {
    if (rank <= 3) return 'from-yellow-500 to-yellow-600'
    if (rank <= 10) return 'from-purple-500 to-purple-600'
    if (rank <= 25) return 'from-blue-500 to-blue-600'
    return 'from-gray-500 to-gray-600'
  }

  const topThree = leaderboardData.slice(0, 3)
  const otherRanks = leaderboardData.slice(3)

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold flex items-center justify-center space-x-2">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <span>Leaderboard</span>
        </h1>
        <p className="text-xl text-muted">
          Compete with other participants and climb the ranks!
        </p>
      </motion.div>

      {/* Time Frame Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center"
      >
        <div className="flex bg-surface rounded-lg p-1">
          {[
            { key: 'all', label: 'All Time' },
            { key: 'weekly', label: 'This Week' },
            { key: 'daily', label: 'Today' }
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setTimeFrame(option.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                timeFrame === option.key
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      {topThree.length >= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-center">🏆 Top Performers 🏆</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center items-end space-x-4">
                {/* 2nd Place */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-center"
                >
                  <div className="w-20 h-16 bg-gradient-to-t from-gray-400 to-gray-500 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div className="mt-2">
                    <img
                      src={topThree[1]?.avatar}
                      alt="Avatar"
                      className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-gray-400"
                    />
                    <p className="font-semibold text-sm">{topThree[1]?.username}</p>
                    <p className="text-xs text-muted">{topThree[1]?.score.toLocaleString()}</p>
                  </div>
                </motion.div>

                {/* 1st Place */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-t from-yellow-500 to-yellow-600 rounded-t-lg flex items-end justify-center pb-2">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <div className="mt-2">
                    <img
                      src={topThree[0]?.avatar}
                      alt="Avatar"
                      className="w-16 h-16 rounded-full mx-auto mb-2 border-4 border-yellow-500 glow"
                    />
                    <p className="font-bold">{topThree[0]?.username}</p>
                    <p className="text-sm text-yellow-500 font-semibold">
                      {topThree[0]?.score.toLocaleString()}
                    </p>
                  </div>
                </motion.div>

                {/* 3rd Place */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="text-center"
                >
                  <div className="w-20 h-12 bg-gradient-to-t from-orange-500 to-orange-600 rounded-t-lg flex items-end justify-center pb-2">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div className="mt-2">
                    <img
                      src={topThree[2]?.avatar}
                      alt="Avatar"
                      className="w-12 h-12 rounded-full mx-auto mb-2 border-2 border-orange-500"
                    />
                    <p className="font-semibold text-sm">{topThree[2]?.username}</p>
                    <p className="text-xs text-muted">{topThree[2]?.score.toLocaleString()}</p>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Full Leaderboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Rankings</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {leaderboardData.map((participant, index) => (
                <motion.div
                  key={participant.walletAddress}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                  className={`leaderboard-rank ${
                    participant.isCurrentUser ? 'border-primary bg-primary/5' : ''
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className="flex-shrink-0">
                      {getRankIcon(participant.rank)}
                    </div>

                    {/* Avatar */}
                    <img
                      src={participant.avatar}
                      alt="Avatar"
                      className={`w-10 h-10 rounded-full ${
                        participant.rank <= 3 ? `border-2 border-${getRankBadgeColor(participant.rank)}` : ''
                      }`}
                    />

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <p className="font-semibold truncate">{participant.username}</p>
                        {participant.isCurrentUser && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted">{participant.walletAddress}</p>
                    </div>

                    {/* Stats */}
                    <div className="hidden md:flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-semibold">{participant.referrals}</p>
                        <p className="text-muted">Referrals</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">${participant.contribution.toLocaleString()}</p>
                        <p className="text-muted">Contributed</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">{participant.nftBadges}</p>
                        <p className="text-muted">NFTs</p>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">
                        {participant.score.toLocaleString()}
                      </p>
                      <p className="text-sm text-muted">points</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {leaderboardData.length === 0 && (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-muted mx-auto mb-4" />
                <p className="text-muted">No participants yet. Be the first to join!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Scoring Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span>How to Earn Points</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Zap className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <h3 className="font-semibold">Daily Spins</h3>
                <p className="text-sm text-muted">50-200 points per spin</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <h3 className="font-semibold">Referrals</h3>
                <p className="text-sm text-muted">500 points per referral</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <h3 className="font-semibold">Contributions</h3>
                <p className="text-sm text-muted">10 points per $1 contributed</p>
              </div>
              <div className="text-center p-4 bg-surface/30 rounded-lg">
                <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <h3 className="font-semibold">NFT Badges</h3>
                <p className="text-sm text-muted">100-1000 points per badge</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
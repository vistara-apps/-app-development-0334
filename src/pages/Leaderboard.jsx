import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, Medal, Award, Users, TrendingUp } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import Card from '../components/ui/Card'

const Leaderboard = () => {
  const { userData, leaderboardData } = useData()

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-muted">#{rank}</span>
    }
  }

  const truncateAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const userRank = leaderboardData.findIndex(user => user.walletAddress === userData?.walletAddress) + 1

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold text-text">Leaderboard</h1>
        <p className="text-muted">Compete with other participants and climb the ranks</p>
      </motion.div>

      {/* User Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center space-y-2">
            <div className="mx-auto p-3 bg-primary/10 rounded-lg w-fit">
              <Trophy className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted">Your Rank</p>
            <p className="text-2xl font-bold text-text">
              {userRank > 0 ? `#${userRank}` : '-'}
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center space-y-2">
            <div className="mx-auto p-3 bg-accent/10 rounded-lg w-fit">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <p className="text-sm text-muted">Your Score</p>
            <p className="text-2xl font-bold text-text">{userData?.leaderboardScore || 0}</p>
          </div>
        </Card>

        <Card>
          <div className="text-center space-y-2">
            <div className="mx-auto p-3 bg-green-500/10 rounded-lg w-fit">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <p className="text-sm text-muted">Total Participants</p>
            <p className="text-2xl font-bold text-text">{leaderboardData.length}</p>
          </div>
        </Card>
      </div>

      {/* Leaderboard Table */}
      <Card>
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-text">Top Participants</h2>
          
          <div className="space-y-4">
            {leaderboardData.map((user, index) => {
              const rank = index + 1
              const isCurrentUser = user.walletAddress === userData?.walletAddress
              
              return (
                <motion.div
                  key={user.walletAddress}
                  className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-200 ${
                    isCurrentUser 
                      ? 'bg-primary/10 border border-primary/20' 
                      : 'bg-bg hover:bg-muted/5'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Rank */}
                  <div className="flex-shrink-0">
                    {getRankIcon(rank)}
                  </div>
                  
                  {/* User Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className={`font-medium ${isCurrentUser ? 'text-primary' : 'text-text'}`}>
                        {truncateAddress(user.walletAddress)}
                      </span>
                      {isCurrentUser && (
                        <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted mt-1">
                      <span>{user.referrals} referrals</span>
                      <span>${user.totalContributed.toLocaleString()} contributed</span>
                    </div>
                  </div>
                  
                  {/* Score */}
                  <div className="text-right">
                    <p className={`text-lg font-bold ${isCurrentUser ? 'text-primary' : 'text-text'}`}>
                      {user.leaderboardScore.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted">points</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Card>

      {/* Scoring Info */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text">How to Earn Points</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Daily Spin Win</span>
                <span className="font-medium text-text">50-200 pts</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Referral Signup</span>
                <span className="font-medium text-text">100 pts</span>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Presale Contribution</span>
                <span className="font-medium text-text">1 pt / $10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">NFT Badge Earned</span>
                <span className="font-medium text-text">500 pts</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Leaderboard
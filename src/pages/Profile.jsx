import React from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Wallet, 
  Trophy, 
  Gift, 
  Copy,
  Star,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { useWallet } from '../contexts/WalletContext'
import { useData } from '../contexts/DataContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const Profile = () => {
  const { walletAddress } = useWallet()
  const { userData, leaderboardData } = useData()

  const truncateAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  const userRank = leaderboardData.findIndex(user => user.walletAddress === userData?.walletAddress) + 1

  const achievements = [
    { 
      id: 1, 
      name: 'Early Bird', 
      description: 'Joined the presale early',
      icon: '🐦',
      earned: true,
      date: '2024-01-15'
    },
    { 
      id: 2, 
      name: 'Top Contributor', 
      description: 'Contributed over $1000',
      icon: '💰',
      earned: (userData?.totalContributed || 0) >= 1000,
      date: userData?.totalContributed >= 1000 ? '2024-01-20' : null
    },
    { 
      id: 3, 
      name: 'Spin Master', 
      description: 'Won 5 daily spins',
      icon: '🎰',
      earned: false,
      date: null
    },
    { 
      id: 4, 
      name: 'Referral Champion', 
      description: 'Referred 10 friends',
      icon: '👥',
      earned: (userData?.referrals || 0) >= 10,
      date: userData?.referrals >= 10 ? '2024-01-25' : null
    }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold text-text">Profile</h1>
        <p className="text-muted">Manage your account and view your achievements</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <User className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-text">Wallet Profile</h2>
                  <p className="text-muted">Connected since {new Date(userData?.joinedAt || Date.now()).toLocaleDateString()}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">
                    Wallet Address
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 p-3 bg-bg rounded-lg border border-muted/20 font-mono text-sm">
                      {walletAddress}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => copyToClipboard(walletAddress)}
                      className="!p-3"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">
                    Referral Code
                  </label>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 p-3 bg-bg rounded-lg border border-muted/20 font-mono text-sm">
                      {userData?.referralCode || 'N/A'}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => copyToClipboard(userData?.referralCode)}
                      className="!p-3"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Achievements */}
          <Card>
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-text flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-accent" />
                Achievements
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                      achievement.earned
                        ? 'border-green-500/30 bg-green-500/5'
                        : 'border-muted/20 bg-bg opacity-60'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${
                          achievement.earned ? 'text-text' : 'text-muted'
                        }`}>
                          {achievement.name}
                        </h4>
                        <p className="text-sm text-muted">{achievement.description}</p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-green-500 mt-1">
                            Earned {new Date(achievement.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      {achievement.earned && (
                        <Star className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-primary" />
                Your Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">Leaderboard Rank</span>
                  <span className="font-medium text-text">
                    {userRank > 0 ? `#${userRank}` : '-'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Total Score</span>
                  <span className="font-medium text-text">{userData?.leaderboardScore || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Contributed</span>
                  <span className="font-medium text-text">
                    ${userData?.totalContributed?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Referrals</span>
                  <span className="font-medium text-text">{userData?.referrals || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">NFTs Earned</span>
                  <span className="font-medium text-text">{userData?.earnedNFTs?.length || 0}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Activity */}
          <Card>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-accent" />
                Recent Activity
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-bg">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-text">Joined presale</p>
                    <p className="text-xs text-muted">2 days ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-bg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-text">Won daily spin</p>
                    <p className="text-xs text-muted">3 days ago</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-2 rounded-lg bg-bg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm text-text">Wallet connected</p>
                    <p className="text-xs text-muted">1 week ago</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Share Referral */}
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <div className="text-center space-y-4">
              <div className="mx-auto p-3 bg-primary/10 rounded-full w-fit">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-text">Invite Friends</h4>
                <p className="text-sm text-muted">
                  Share your referral code and earn bonus points
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => copyToClipboard(`Join Solana Presale Pro with my code: ${userData?.referralCode}`)}
                className="w-full"
              >
                Share Code
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Profile
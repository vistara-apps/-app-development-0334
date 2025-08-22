import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useUser } from '../contexts/UserContext'
import { usePresale } from '../contexts/PresaleContext'
import { 
  User, 
  Copy, 
  ExternalLink, 
  Trophy,
  Star,
  Coins,
  Users,
  Calendar,
  Share2,
  Gift,
  Target,
  TrendingUp
} from 'lucide-react'

export function Profile() {
  const { user, updateUser } = useUser()
  const { presaleData } = usePresale()
  const [showReferralModal, setShowReferralModal] = useState(false)

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="text-center p-8">
          <CardContent>
            <User className="w-16 h-16 text-muted mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Connect Your Wallet</h2>
            <p className="text-muted mb-6">
              Connect your Solana wallet to view your profile and track your progress
            </p>
            <Button>Connect Wallet</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const copyReferralLink = () => {
    const referralLink = `${window.location.origin}?ref=${user.referralCode}`
    navigator.clipboard.writeText(referralLink)
    alert('Referral link copied to clipboard!')
  }

  const shareReferralLink = () => {
    const referralLink = `${window.location.origin}?ref=${user.referralCode}`
    const shareText = `Join me on Solana Presale Pro! Use my referral code ${user.referralCode} to get bonus rewards. ${referralLink}`
    
    if (navigator.share) {
      navigator.share({
        title: 'Join Solana Presale Pro',
        text: shareText,
      })
    } else {
      copyReferralLink()
    }
  }

  const achievements = [
    {
      id: 1,
      name: 'First Spin',
      description: 'Completed your first daily spin',
      icon: '🎯',
      unlocked: user.lastSpinDate !== null,
      date: user.lastSpinDate
    },
    {
      id: 2,
      name: 'Early Supporter',
      description: 'Joined within the first 1000 users',
      icon: '🌟',
      unlocked: true,
      date: user.joinedAt
    },
    {
      id: 3,
      name: 'NFT Collector',
      description: 'Earned your first NFT badge',
      icon: '🎨',
      unlocked: user.earnedNFTs.length > 0,
      date: user.earnedNFTs[0]?.mintedTimestamp
    },
    {
      id: 4,
      name: 'High Roller',
      description: 'Contributed over $1000',
      icon: '💎',
      unlocked: user.totalContributed >= 1000,
      date: user.totalContributed >= 1000 ? new Date().toISOString() : null
    },
    {
      id: 5,
      name: 'Referral Master',
      description: 'Referred 5 or more users',
      icon: '🤝',
      unlocked: user.totalReferrals >= 5,
      date: user.totalReferrals >= 5 ? new Date().toISOString() : null
    }
  ]

  const stats = [
    {
      label: 'Leaderboard Score',
      value: user.leaderboardScore.toLocaleString(),
      icon: Trophy,
      color: 'text-yellow-500'
    },
    {
      label: 'NFT Badges',
      value: user.earnedNFTs.length,
      icon: Star,
      color: 'text-purple-500'
    },
    {
      label: 'Total Contributed',
      value: `$${user.totalContributed.toLocaleString()}`,
      icon: Coins,
      color: 'text-green-500'
    },
    {
      label: 'Referrals',
      value: user.totalReferrals,
      icon: Users,
      color: 'text-blue-500'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto">
          <User className="w-12 h-12 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">
            {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
          </h1>
          <p className="text-muted">
            Member since {new Date(user.joinedAt).toLocaleDateString()}
          </p>
        </div>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card variant="gradient-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Performance Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="text-center"
                  >
                    <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Referral Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-green-500" />
                <span>Referral Program</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center p-6 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg border border-green-500/20">
                <h3 className="text-xl font-bold mb-2">Your Referral Code</h3>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <code className="text-2xl font-mono font-bold bg-surface px-4 py-2 rounded">
                    {user.referralCode}
                  </code>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={copyReferralLink}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted mb-4">
                  Share your code and earn 500 points for each successful referral!
                </p>
                <div className="flex justify-center space-x-2">
                  <Button onClick={copyReferralLink} variant="outline">
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Link
                  </Button>
                  <Button onClick={shareReferralLink}>
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-surface/30 rounded-lg">
                  <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{user.totalReferrals}</p>
                  <p className="text-sm text-muted">Total Referrals</p>
                </div>
                <div className="text-center p-4 bg-surface/30 rounded-lg">
                  <Trophy className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{user.totalReferrals * 500}</p>
                  <p className="text-sm text-muted">Points Earned</p>
                </div>
                <div className="text-center p-4 bg-surface/30 rounded-lg">
                  <Target className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <p className="text-2xl font-bold">{Math.max(0, 10 - user.totalReferrals)}</p>
                  <p className="text-sm text-muted">To Next Bonus</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <a
                href="/presale"
                className="flex items-center justify-between p-3 bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <Coins className="w-5 h-5 text-primary" />
                  <span className="font-medium">Join Presale</span>
                </div>
                <ExternalLink className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="/staking"
                className="flex items-center justify-between p-3 bg-accent/10 rounded-lg hover:bg-accent/20 transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span className="font-medium">Stake Tokens</span>
                </div>
                <ExternalLink className="w-4 h-4 text-accent group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="/leaderboard"
                className="flex items-center justify-between p-3 bg-yellow-500/10 rounded-lg hover:bg-yellow-500/20 transition-colors group"
              >
                <div className="flex items-center space-x-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="font-medium">View Rankings</span>
                </div>
                <ExternalLink className="w-4 h-4 text-yellow-500 group-hover:translate-x-1 transition-transform" />
              </a>
            </CardContent>
          </Card>

          {/* Wallet Info */}
          <Card>
            <CardHeader>
              <CardTitle>Wallet Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Address:</span>
                <div className="flex items-center space-x-2">
                  <code className="text-xs">
                    {user.walletAddress.slice(0, 8)}...{user.walletAddress.slice(-6)}
                  </code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => navigator.clipboard.writeText(user.walletAddress)}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Network:</span>
                <span className="text-sm font-medium">Solana Devnet</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Joined:</span>
                <span className="text-sm font-medium">
                  {new Date(user.joinedAt).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* NFT Badges */}
      {user.earnedNFTs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-purple-500" />
                <span>NFT Badge Collection</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {user.earnedNFTs.map((nft, index) => (
                  <motion.div
                    key={nft.badgeId}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className="nft-badge"
                  >
                    <div className="w-full h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg mb-3 flex items-center justify-center">
                      <Star className="w-8 h-8 text-purple-500" />
                    </div>
                    <h4 className="font-semibold text-sm">{nft.name}</h4>
                    <p className="text-xs text-muted">{nft.description}</p>
                    <p className="text-xs text-muted mt-1">
                      {new Date(nft.mintedTimestamp).toLocaleDateString()}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span>Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + index * 0.1 }}
                  className={`p-4 rounded-lg border transition-all ${
                    achievement.unlocked 
                      ? 'border-green-500/50 bg-green-500/5' 
                      : 'border-border bg-surface/30 opacity-60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{achievement.name}</h4>
                      <p className="text-xs text-muted">{achievement.description}</p>
                      {achievement.unlocked && achievement.date && (
                        <p className="text-xs text-green-500 mt-1">
                          Unlocked {new Date(achievement.date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {achievement.unlocked && (
                      <div className="text-green-500">
                        <Trophy className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
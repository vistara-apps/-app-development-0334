import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Coins, 
  Clock, 
  Target, 
  TrendingUp,
  Shield,
  Star,
  DollarSign
} from 'lucide-react'
import { useData } from '../contexts/DataContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import ProgressBar from '../components/ui/ProgressBar'
import Tabs from '../components/ui/Tabs'
import Modal from '../components/ui/Modal'

const Presale = () => {
  const { userData, presaleData, contributeToPresale, loading } = useData()
  const [amount, setAmount] = useState('')
  const [selectedToken, setSelectedToken] = useState('USDC')
  const [showContributionModal, setShowContributionModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handleContribute = async () => {
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return
    
    setShowContributionModal(false)
    const success = await contributeToPresale(parseFloat(amount), selectedToken)
    
    if (success) {
      setAmount('')
      setShowSuccessModal(true)
    }
  }

  const stakingTiers = presaleData?.stakingTiersConfig || []
  const userTier = stakingTiers.find(tier => 
    (userData?.totalContributed || 0) >= tier.minStakeAmount
  ) || stakingTiers[0]

  const progressPercentage = presaleData ? 
    (presaleData.raisedAmountUSD / presaleData.hardCap) * 100 : 0

  const presaleTab = (
    <div className="space-y-8">
      {/* Live Progress */}
      <Card variant="gradient-border">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-text">Solana Presale Pro Token (SPP)</h2>
            <p className="text-muted">Join the future of gamified token launches</p>
          </div>
          
          <div className="space-y-4">
            <ProgressBar
              value={presaleData?.raisedAmountUSD || 0}
              max={presaleData?.hardCap || 1}
              className="h-4"
            />
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-sm text-muted">Raised</p>
                <p className="text-lg font-bold text-text">
                  ${presaleData?.raisedAmountUSD?.toLocaleString() || 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted">Goal</p>
                <p className="text-lg font-bold text-text">
                  ${presaleData?.hardCap?.toLocaleString() || 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted">Price</p>
                <p className="text-lg font-bold text-text">
                  ${presaleData?.tokenPrice || 0}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted">Progress</p>
                <p className="text-lg font-bold text-primary">
                  {progressPercentage.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Contribution Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-text flex items-center">
              <Coins className="w-5 h-5 mr-2 text-primary" />
              Contribute to Presale
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Amount
                </label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-muted mb-2">
                  Token
                </label>
                <div className="flex space-x-2">
                  {['USDC', 'SOL'].map((token) => (
                    <button
                      key={token}
                      onClick={() => setSelectedToken(token)}
                      className={`flex-1 py-2 px-4 rounded-lg border transition-all duration-200 ${
                        selectedToken === token
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-muted/20 bg-bg text-muted hover:text-text'
                      }`}
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>
              
              {amount && (
                <div className="p-4 bg-bg rounded-lg border border-muted/20">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">You'll receive:</span>
                    <span className="font-medium text-text">
                      {(parseFloat(amount) / (presaleData?.tokenPrice || 0.1)).toLocaleString()} SPP
                    </span>
                  </div>
                  {userTier && userTier.bonusPercentage > 0 && (
                    <div className="flex justify-between text-sm mt-2">
                      <span className="text-muted">Bonus ({userTier.name} tier):</span>
                      <span className="font-medium text-green-500">
                        +{((parseFloat(amount) / (presaleData?.tokenPrice || 0.1)) * userTier.bonusPercentage / 100).toLocaleString()} SPP
                      </span>
                    </div>
                  )}
                </div>
              )}
              
              <Button
                variant="primary"
                onClick={() => setShowContributionModal(true)}
                disabled={!amount || parseFloat(amount) <= 0 || loading}
                className="w-full"
              >
                {loading ? 'Processing...' : 'Contribute Now'}
              </Button>
            </div>
          </div>
        </Card>

        {/* Your Stats */}
        <Card>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-text flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-accent" />
              Your Participation
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted">Total Contributed</span>
                <span className="font-medium text-text">
                  ${userData?.totalContributed?.toLocaleString() || 0}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted">Current Tier</span>
                <span className={`font-medium px-2 py-1 rounded-full text-xs ${
                  userTier?.name === 'Diamond' ? 'bg-purple-500/10 text-purple-500' :
                  userTier?.name === 'Gold' ? 'bg-yellow-500/10 text-yellow-500' :
                  userTier?.name === 'Silver' ? 'bg-gray-400/10 text-gray-400' :
                  'bg-amber-600/10 text-amber-600'
                }`}>
                  {userTier?.name || 'Bronze'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted">Bonus Rate</span>
                <span className="font-medium text-green-500">
                  +{userTier?.bonusPercentage || 0}%
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-muted">Referral Code</span>
                <span className="font-medium text-primary font-mono text-sm">
                  {userData?.referralCode || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )

  const stakingTab = (
    <div className="space-y-8">
      <Card>
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-text">Staking Tiers</h3>
          <p className="text-muted">
            Stake tokens to unlock higher bonus rates and exclusive perks
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stakingTiers.map((tier) => {
              const isCurrentTier = userTier?.tierId === tier.tierId
              const isUnlocked = (userData?.totalContributed || 0) >= tier.minStakeAmount
              
              return (
                <motion.div
                  key={tier.tierId}
                  className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                    isCurrentTier 
                      ? 'border-primary bg-primary/10' 
                      : isUnlocked
                      ? 'border-green-500/30 bg-green-500/5'
                      : 'border-muted/20 bg-bg'
                  }`}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="text-center space-y-3">
                    <div className={`mx-auto p-3 rounded-full w-fit ${
                      tier.name === 'Diamond' ? 'bg-purple-500/10' :
                      tier.name === 'Gold' ? 'bg-yellow-500/10' :
                      tier.name === 'Silver' ? 'bg-gray-400/10' :
                      'bg-amber-600/10'
                    }`}>
                      <Star className={`w-6 h-6 ${
                        tier.name === 'Diamond' ? 'text-purple-500' :
                        tier.name === 'Gold' ? 'text-yellow-500' :
                        tier.name === 'Silver' ? 'text-gray-400' :
                        'text-amber-600'
                      }`} />
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-text">{tier.name}</h4>
                      <p className="text-sm text-muted">
                        ${tier.minStakeAmount.toLocaleString()} min
                      </p>
                    </div>
                    
                    <div className="text-lg font-bold text-primary">
                      +{tier.bonusPercentage}%
                    </div>
                    
                    {isCurrentTier && (
                      <div className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full">
                        Current Tier
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Card>
    </div>
  )

  const tabs = [
    { label: 'Presale', content: presaleTab },
    { label: 'Staking Tiers', content: stakingTab }
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold text-text">Token Presale</h1>
        <p className="text-muted">Secure your SPP tokens and earn exclusive rewards</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted">Progress</p>
              <p className="text-xl font-bold text-text">{progressPercentage.toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-500/10 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted">Your Investment</p>
              <p className="text-xl font-bold text-text">
                ${userData?.totalContributed?.toLocaleString() || 0}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg">
              <Star className="w-6 h-6 text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-muted">Your Tier</p>
              <p className="text-xl font-bold text-text">{userTier?.name || 'Bronze'}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted">Time Left</p>
              <p className="text-xl font-bold text-text">15d 4h</p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs tabs={tabs} />

      {/* Contribution Confirmation Modal */}
      <Modal
        isOpen={showContributionModal}
        onClose={() => setShowContributionModal(false)}
        title="Confirm Contribution"
      >
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-muted">Amount:</span>
              <span className="font-medium text-text">{amount} {selectedToken}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Tokens to receive:</span>
              <span className="font-medium text-text">
                {(parseFloat(amount || 0) / (presaleData?.tokenPrice || 0.1)).toLocaleString()} SPP
              </span>
            </div>
            {userTier && userTier.bonusPercentage > 0 && (
              <div className="flex justify-between">
                <span className="text-muted">Tier bonus:</span>
                <span className="font-medium text-green-500">
                  +{((parseFloat(amount || 0) / (presaleData?.tokenPrice || 0.1)) * userTier.bonusPercentage / 100).toLocaleString()} SPP
                </span>
              </div>
            )}
          </div>
          
          <div className="flex space-x-4">
            <Button
              variant="secondary"
              onClick={() => setShowContributionModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleContribute}
              disabled={loading}
              className="flex-1"
            >
              {loading ? 'Processing...' : 'Confirm'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Contribution Successful!"
      >
        <div className="text-center space-y-6">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <Shield className="w-10 h-10 text-white" />
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-text mb-2">Thank You!</h3>
            <p className="text-muted">
              Your contribution has been successfully processed. Tokens will be distributed after the presale ends.
            </p>
          </div>
          
          <Button
            variant="primary"
            onClick={() => setShowSuccessModal(false)}
            className="w-full"
          >
            Continue
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export default Presale
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Gift, Clock, Award } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

const DailySpin = () => {
  const { userData, performSpin, loading } = useData()
  const [isSpinning, setIsSpinning] = useState(false)
  const [spinResult, setSpinResult] = useState(null)
  const [showResult, setShowResult] = useState(false)

  const wheelSegments = [
    { label: '50 Tokens', color: 'from-blue-500 to-blue-600', icon: '🪙' },
    { label: '100 Tokens', color: 'from-green-500 to-green-600', icon: '💰' },
    { label: 'NFT Badge', color: 'from-purple-500 to-purple-600', icon: '🏆' },
    { label: '10% Discount', color: 'from-orange-500 to-orange-600', icon: '🎁' },
    { label: 'Early Access', color: 'from-red-500 to-red-600', icon: '⚡' },
    { label: '5 Raffle Tickets', color: 'from-yellow-500 to-yellow-600', icon: '🎫' }
  ]

  const handleSpin = async () => {
    if (userData?.spinAttempts <= 0 || loading || isSpinning) return
    
    setIsSpinning(true)
    
    const result = await performSpin()
    
    setTimeout(() => {
      setIsSpinning(false)
      setSpinResult(result)
      setShowResult(true)
    }, 3000)
  }

  const canSpin = userData?.spinAttempts > 0 && !loading && !isSpinning

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <h1 className="text-3xl font-bold text-text">Daily Spin</h1>
        <p className="text-muted">Spin the wheel to win exciting rewards</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Spin Wheel */}
        <div className="lg:col-span-2">
          <Card className="text-center space-y-8">
            <div className="relative mx-auto w-80 h-80">
              {/* Wheel */}
              <motion.div
                className="relative w-full h-full rounded-full border-8 border-primary overflow-hidden"
                animate={{ 
                  rotate: isSpinning ? 360 * 5 + Math.random() * 360 : 0 
                }}
                transition={{ 
                  duration: isSpinning ? 3 : 0,
                  ease: "easeOut"
                }}
              >
                {wheelSegments.map((segment, index) => (
                  <div
                    key={index}
                    className={`absolute w-1/2 h-1/2 origin-bottom-right bg-gradient-to-br ${segment.color}`}
                    style={{
                      transform: `rotate(${index * 60}deg)`,
                      clipPath: 'polygon(0 0, 100% 0, 86.6% 50%)'
                    }}
                  >
                    <div className="absolute top-4 right-8 text-white text-xs font-bold transform -rotate-30">
                      <div className="text-lg">{segment.icon}</div>
                      <div className="mt-1">{segment.label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>
              
              {/* Pointer */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
                <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white"></div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 text-sm text-muted">
                <Clock className="w-4 h-4" />
                <span>Next spin available in: {userData?.spinAttempts > 0 ? 'Now' : '22:45:30'}</span>
              </div>
              
              <Button
                variant="primary"
                size="lg"
                onClick={handleSpin}
                disabled={!canSpin}
                className="w-full max-w-xs"
              >
                {isSpinning ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                    Spinning...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Spin Now ({userData?.spinAttempts || 0} left)
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Stats & Rewards */}
        <div className="space-y-6">
          <Card>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text flex items-center">
                <Gift className="w-5 h-5 mr-2 text-primary" />
                Your Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted">Spins Available</span>
                  <span className="font-medium text-text">{userData?.spinAttempts || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Total Score</span>
                  <span className="font-medium text-text">{userData?.leaderboardScore || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">NFTs Earned</span>
                  <span className="font-medium text-text">{userData?.earnedNFTs?.length || 0}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text flex items-center">
                <Award className="w-5 h-5 mr-2 text-accent" />
                Possible Rewards
              </h3>
              
              <div className="space-y-2">
                {wheelSegments.map((segment, index) => (
                  <div key={index} className="flex items-center space-x-3 p-2 rounded-lg bg-bg">
                    <span className="text-lg">{segment.icon}</span>
                    <span className="text-sm text-muted">{segment.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <div className="text-center space-y-2">
              <h4 className="font-semibold text-text">Pro Tip</h4>
              <p className="text-sm text-muted">
                Connect with friends and earn referral bonuses to get more daily spins!
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Result Modal */}
      <Modal
        isOpen={showResult}
        onClose={() => setShowResult(false)}
        title="Congratulations!"
      >
        {spinResult && (
          <motion.div
            className="text-center space-y-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Gift className="w-10 h-10 text-white" />
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-text mb-2">You Won!</h3>
              <p className="text-lg text-accent font-semibold">{spinResult.result}</p>
            </div>
            
            <p className="text-sm text-muted">
              Your reward has been added to your account. Check your profile for details.
            </p>
            
            <Button
              variant="primary"
              onClick={() => setShowResult(false)}
              className="w-full"
            >
              Awesome!
            </Button>
          </motion.div>
        )}
      </Modal>
    </div>
  )
}

export default DailySpin
import React, { useState, useEffect } from 'react';
import { Share2, Copy, Users, Gift, Check, Trophy, Star, ExternalLink, MessageCircle, Mail, Twitter } from 'lucide-react';

const ReferFriend = ({ user, userStats, onUpdateStats }) => {
  const [referralCode, setReferralCode] = useState('');
  const [referralStats, setReferralStats] = useState({ 
    totalReferred: 0, 
    pendingRewards: 0, 
    earnedPoints: 0,
    referredFriends: []
  });
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Load referral data on component mount
  useEffect(() => {
    if (user?.email) {
      loadReferralData();
      generateReferralCode();
    }
  }, [user]);

  // Generate unique referral code for user
  const generateReferralCode = () => {
    if (user?.email) {
      // Create referral code based on user email
      const emailHash = btoa(user.email).substring(0, 8).toUpperCase();
      const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
      const code = `ECO${emailHash}${randomSuffix}`;
      setReferralCode(code);
      
      // Save to localStorage
      localStorage.setItem(`referral_code_${user.email}`, code);
    }
  };

  // Load referral statistics from localStorage
  const loadReferralData = () => {
    try {
      const savedStats = localStorage.getItem(`referral_stats_${user.email}`);
      if (savedStats) {
        const stats = JSON.parse(savedStats);
        setReferralStats(stats);
      }
    } catch (error) {
      console.error('Error loading referral data:', error);
    }
  };

  // Save referral statistics to localStorage
  const saveReferralData = (newStats) => {
    try {
      localStorage.setItem(`referral_stats_${user.email}`, JSON.stringify(newStats));
      setReferralStats(newStats);
    } catch (error) {
      console.error('Error saving referral data:', error);
    }
  };

  // Copy referral code to clipboard
  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = referralCode;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  // Copy referral link to clipboard
  const copyReferralLink = async () => {
    const referralLink = `${window.location.origin}?ref=${referralCode}`;
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (error) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = referralLink;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Share via Web Share API or fallback methods
  const shareReferralLink = async (method = 'native') => {
    const referralLink = `${window.location.origin}?ref=${referralCode}`;
    const shareText = `🌱 Join me on Eco-Scan and help save the planet! Use my referral code ${referralCode} to get bonus points when you start scanning waste. Together we can make a difference! 🌍♻️`;

    if (method === 'native' && navigator.share) {
      try {
        await navigator.share({
          title: 'Join Eco-Scan - Waste Classification App',
          text: shareText,
          url: referralLink
        });
      } catch (error) {
        console.log('Native sharing cancelled or failed');
      }
    } else if (method === 'whatsapp') {
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + referralLink)}`;
      window.open(whatsappUrl, '_blank');
    } else if (method === 'twitter') {
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(referralLink)}`;
      window.open(twitterUrl, '_blank');
    } else if (method === 'email') {
      const emailUrl = `mailto:?subject=${encodeURIComponent('Join Eco-Scan!')}&body=${encodeURIComponent(shareText + ' ' + referralLink)}`;
      window.open(emailUrl);
    } else if (method === 'sms') {
      const smsUrl = `sms:?body=${encodeURIComponent(shareText + ' ' + referralLink)}`;
      window.open(smsUrl);
    }
  };

  // Claim pending rewards
  const claimRewards = () => {
    if (referralStats.pendingRewards > 0) {
      const newUserStats = {
        ...userStats,
        points: userStats.points + referralStats.pendingRewards
      };
      
      const newReferralStats = {
        ...referralStats,
        earnedPoints: referralStats.earnedPoints + referralStats.pendingRewards,
        pendingRewards: 0
      };

      onUpdateStats(newUserStats);
      saveReferralData(newReferralStats);
    }
  };

  // Referral rewards configuration
  const rewards = {
    friendJoins: 25,      // Points when friend signs up
    friendFirstScan: 50,  // Points when friend completes first scan
    friendMilestone: 25   // Points for friend milestones (10, 25, 50 scans)
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
          <h1 className="text-3xl font-bold flex items-center">
            <Users className="w-8 h-8 mr-3" />
            Refer Friends
          </h1>
          <p className="mt-2 text-purple-100">
            Invite friends to join Eco-Scan and earn bonus points together!
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-800">{referralStats.totalReferred}</div>
              <div className="text-green-600 text-sm">Friends Referred</div>
            </div>
            <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-800">{referralStats.earnedPoints}</div>
              <div className="text-blue-600 text-sm">Points Earned</div>
            </div>
            <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-800">{referralStats.pendingRewards}</div>
              <div className="text-yellow-600 text-sm">Pending Rewards</div>
            </div>
            <div className="bg-gradient-to-r from-purple-100 to-purple-200 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-800">{referralCode ? '✓' : '...'}</div>
              <div className="text-purple-600 text-sm">Referral Status</div>
            </div>
          </div>

          {/* Claim Rewards Button */}
          {referralStats.pendingRewards > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-yellow-800">🎉 Rewards Available!</h3>
                  <p className="text-yellow-700 text-sm">You have {referralStats.pendingRewards} points ready to claim</p>
                </div>
                <button
                  onClick={claimRewards}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                >
                  Claim Points
                </button>
              </div>
            </div>
          )}

          {/* Your Referral Code */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Gift className="w-6 h-6 mr-2 text-purple-600" />
              Your Referral Code
            </h2>
            
            <div className="bg-white border-2 border-dashed border-purple-300 rounded-lg p-4 mb-4">
              <div className="text-center">
                <div className="text-3xl font-mono font-bold text-purple-600 mb-2">
                  {referralCode || 'Generating...'}
                </div>
                <p className="text-gray-600 text-sm">Share this code with friends</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              <button
                onClick={copyReferralCode}
                className={`flex items-center justify-center px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  copiedCode 
                    ? 'bg-green-500 text-white' 
                    : 'bg-purple-500 hover:bg-purple-600 text-white'
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Code Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Code
                  </>
                )}
              </button>
              
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center justify-center px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
              >
                <Share2 className="w-5 h-5 mr-2" />
                Share Link
              </button>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Star className="w-6 h-6 mr-2 text-yellow-500" />
              How Referrals Work
            </h2>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl mb-3">1️⃣</div>
                <h3 className="font-semibold text-gray-800 mb-2">Share Your Code</h3>
                <p className="text-gray-600 text-sm">Send your referral code to friends via social media, email, or messaging</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl mb-3">2️⃣</div>
                <h3 className="font-semibold text-gray-800 mb-2">Friend Joins</h3>
                <p className="text-gray-600 text-sm">Your friend signs up using your code and gets <span className="font-semibold text-green-600">+25 bonus points</span></p>
              </div>
              
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl mb-3">3️⃣</div>
                <h3 className="font-semibold text-gray-800 mb-2">Both Earn Points</h3>
                <p className="text-gray-600 text-sm">You get <span className="font-semibold text-purple-600">+75 points total</span> when they complete their first scan</p>
              </div>
            </div>
          </div>

          {/* Rewards Breakdown */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-500" />
              Reward Breakdown
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-white rounded-lg p-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Friend Signs Up</div>
                    <div className="text-gray-600 text-sm">When your friend creates an account</div>
                  </div>
                </div>
                <div className="text-green-600 font-bold">+{rewards.friendJoins} pts</div>
              </div>
              
              <div className="flex items-center justify-between bg-white rounded-lg p-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <Gift className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Friend's First Scan</div>
                    <div className="text-gray-600 text-sm">When your friend scans their first item</div>
                  </div>
                </div>
                <div className="text-purple-600 font-bold">+{rewards.friendFirstScan} pts</div>
              </div>
              
              <div className="flex items-center justify-between bg-white rounded-lg p-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Star className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Friend Milestones</div>
                    <div className="text-gray-600 text-sm">Bonus points at 10, 25, 50 scans</div>
                  </div>
                </div>
                <div className="text-blue-600 font-bold">+{rewards.friendMilestone} pts each</div>
              </div>
            </div>
          </div>

          {/* Referred Friends List */}
          {referralStats.referredFriends.length > 0 && (
            <div className="bg-gray-50 rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Your Referred Friends</h2>
              <div className="space-y-2">
                {referralStats.referredFriends.map((friend, index) => (
                  <div key={index} className="flex items-center justify-between bg-white rounded-lg p-3">
                    <div>
                      <div className="font-semibold text-gray-800">{friend.name}</div>
                      <div className="text-gray-600 text-sm">Joined {friend.joinDate}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-600 font-semibold">+{friend.pointsEarned} pts</div>
                      <div className="text-gray-500 text-sm">{friend.scans} scans</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              aria-label="Close"
            >
              ✕
            </button>
            
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Share2 className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Share Your Referral</h2>
              <p className="text-gray-600 text-sm">Choose how to share your referral link</p>
            </div>

            <div className="space-y-3">
              <button
                onClick={copyReferralLink}
                className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  copiedLink 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                }`}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-5 h-5 mr-2" />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 mr-2" />
                    Copy Link
                  </>
                )}
              </button>

              <button
                onClick={() => shareReferralLink('whatsapp')}
                className="w-full flex items-center justify-center px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Share on WhatsApp
              </button>

              <button
                onClick={() => shareReferralLink('twitter')}
                className="w-full flex items-center justify-center px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
              >
                <Twitter className="w-5 h-5 mr-2" />
                Share on Twitter
              </button>

              <button
                onClick={() => shareReferralLink('email')}
                className="w-full flex items-center justify-center px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
              >
                <Mail className="w-5 h-5 mr-2" />
                Share via Email
              </button>

              {navigator.share && (
                <button
                  onClick={() => shareReferralLink('native')}
                  className="w-full flex items-center justify-center px-4 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-semibold transition-colors"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  More Options
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferFriend;
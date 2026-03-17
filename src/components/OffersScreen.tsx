import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Gift, Tag, Copy, Check, X, Clock, Star, 
  TrendingUp, Zap, Percent, ArrowLeft, Sparkles
} from 'lucide-react';

interface OffersScreenProps {
  onBack: () => void;
}

export function OffersScreen({ onBack }: OffersScreenProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const offers = [
    {
      id: '1',
      title: 'FIRST100',
      code: 'FIRST100',
      discount: '100% OFF',
      description: 'Get 100% off on delivery charges for your first order',
      maxDiscount: 500,
      minOrder: 0,
      validity: 'Valid for new users only',
      type: 'new',
      color: 'from-orange-500 to-red-500',
      icon: Sparkles,
    },
    {
      id: '2',
      title: 'FLAT200',
      code: 'FLAT200',
      discount: '₹200 OFF',
      description: 'Flat ₹200 off on orders above ₹1000',
      maxDiscount: 200,
      minOrder: 1000,
      validity: 'Valid till Feb 28, 2026',
      type: 'flat',
      color: 'from-blue-500 to-purple-500',
      icon: Tag,
    },
    {
      id: '3',
      title: 'WEEKEND20',
      code: 'WEEKEND20',
      discount: '20% OFF',
      description: 'Extra 20% off on weekend deliveries (Sat-Sun)',
      maxDiscount: 300,
      minOrder: 500,
      validity: 'Valid on weekends only',
      type: 'weekend',
      color: 'from-green-500 to-teal-500',
      icon: Percent,
    },
    {
      id: '4',
      title: 'EXPRESS50',
      code: 'EXPRESS50',
      discount: '₹50 OFF',
      description: 'Get ₹50 off on express delivery orders',
      maxDiscount: 50,
      minOrder: 300,
      validity: 'Valid for 7 days',
      type: 'express',
      color: 'from-yellow-500 to-orange-500',
      icon: Zap,
    },
    {
      id: '5',
      title: 'FURNITURE15',
      code: 'FURNITURE15',
      discount: '15% OFF',
      description: '15% off on furniture deliveries',
      maxDiscount: 400,
      minOrder: 800,
      validity: 'Valid till Feb 15, 2026',
      type: 'category',
      color: 'from-purple-500 to-pink-500',
      icon: TrendingUp,
    },
    {
      id: '6',
      title: 'REFER100',
      code: 'REFER100',
      discount: '₹100 OFF',
      description: 'Refer a friend and both get ₹100 off',
      maxDiscount: 100,
      minOrder: 0,
      validity: 'Unlimited referrals',
      type: 'referral',
      color: 'from-pink-500 to-rose-500',
      icon: Star,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-6 shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-xl"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div>
            <h1 className="text-white">Offers & Coupons</h1>
            <p className="text-white/80 text-sm">{offers.length} offers available</p>
          </div>
        </div>
      </div>

      {/* Offers List */}
      <div className="px-6 py-6 space-y-4">
        {offers.map((offer, index) => (
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-md overflow-hidden"
          >
            {/* Offer Header */}
            <div className={`bg-gradient-to-r ${offer.color} p-5 text-white`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <offer.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-lg mb-1">{offer.discount}</p>
                    <p className="text-white/80 text-sm">{offer.title}</p>
                  </div>
                </div>
                <Gift className="w-6 h-6" />
              </div>
            </div>

            {/* Offer Details */}
            <div className="p-5">
              <p className="text-gray-700 text-sm mb-4">{offer.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-600">Max discount: ₹{offer.maxDiscount}</span>
                </div>
                {offer.minOrder > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div>
                    <span className="text-gray-600">Min order: ₹{offer.minOrder}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{offer.validity}</span>
                </div>
              </div>

              {/* Coupon Code */}
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border-2 border-dashed border-purple-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Coupon Code</p>
                    <p className="text-gray-900 tracking-wider">{offer.code}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCopy(offer.code)}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-colors ${
                      copiedCode === offer.code
                        ? 'bg-green-500 text-white'
                        : 'bg-purple-600 text-white hover:bg-purple-700'
                    }`}
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span className="text-sm">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span className="text-sm">Copy</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>

              {/* Terms & Conditions Toggle */}
              <motion.button
                onClick={() => setSelectedOffer(selectedOffer === offer.id ? null : offer.id)}
                className="mt-3 text-sm text-purple-600 hover:text-purple-700 transition-colors"
              >
                {selectedOffer === offer.id ? 'Hide' : 'View'} Terms & Conditions
              </motion.button>

              {selectedOffer === offer.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t text-xs text-gray-600 space-y-1"
                >
                  <p>• Offer valid for limited time only</p>
                  <p>• Cannot be combined with other offers</p>
                  <p>• Applicable on delivery charges only</p>
                  <p>• Terms and conditions apply</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Referral Banner */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-6 h-6 text-yellow-300" />
                <h3 className="text-white">Refer & Earn</h3>
              </div>
              <p className="text-white/80 text-sm mb-4">
                Share your referral code and earn ₹100 for every successful referral
              </p>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                <code className="text-white tracking-wider">REF{Math.floor(Math.random() * 10000)}</code>
              </div>
            </div>
            <Gift className="w-12 h-12 text-white/40" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

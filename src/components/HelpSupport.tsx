import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, MessageCircle, Phone, Mail, 
  HelpCircle, ChevronRight, ChevronDown, Search,
  Clock, CheckCircle, X, Send, Headphones
} from 'lucide-react';

interface HelpSupportProps {
  onBack: () => void;
}

export function HelpSupport({ onBack }: HelpSupportProps) {
  const [selectedTab, setSelectedTab] = useState<'faq' | 'contact' | 'chat'>('faq');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: '1', text: 'Hi! How can I help you today?', sender: 'support', time: '10:30 AM' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const faqs = [
    {
      id: '1',
      category: 'Booking',
      question: 'How do I book a delivery?',
      answer: 'To book a delivery, tap on "Book Now" from the home screen, select your items, enter pickup and delivery locations, choose date & time, and confirm payment method.',
    },
    {
      id: '2',
      category: 'Booking',
      question: 'Can I book for multiple items?',
      answer: 'Yes! You can select multiple items in a single booking. Just tap on each item you want to deliver and adjust quantities as needed.',
    },
    {
      id: '3',
      category: 'Payment',
      question: 'What payment methods are accepted?',
      answer: 'We accept Cash on Delivery, UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, and Wallet payments.',
    },
    {
      id: '4',
      category: 'Payment',
      question: 'Is my payment information secure?',
      answer: 'Yes, all payment information is encrypted and processed through secure payment gateways. We never store your card details.',
    },
    {
      id: '5',
      category: 'Delivery',
      question: 'How can I track my delivery?',
      answer: 'Once your order is confirmed, you can track it in real-time from the "Active Orders" section. You\'ll see live GPS tracking of your driver.',
    },
    {
      id: '6',
      category: 'Delivery',
      question: 'What if my item gets damaged during delivery?',
      answer: 'All deliveries are insured. If any damage occurs, report it immediately through the app and we\'ll process your claim within 24 hours.',
    },
    {
      id: '7',
      category: 'Account',
      question: 'How do I add money to my wallet?',
      answer: 'Go to Wallet section, tap "Add Money", enter amount, choose payment method, and confirm. Money will be added instantly.',
    },
    {
      id: '8',
      category: 'Account',
      question: 'Can I cancel my order?',
      answer: 'Yes, you can cancel before the driver picks up your item. Cancellation charges may apply based on our policy.',
    },
  ];

  const categories = ['All', 'Booking', 'Payment', 'Delivery', 'Account'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const userMessage = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'user',
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    
    setChatMessages([...chatMessages, userMessage]);
    setNewMessage('');

    // Simulate support response
    setTimeout(() => {
      const supportMessage = {
        id: (Date.now() + 1).toString(),
        text: 'Thank you for your message. Our support team will get back to you shortly.',
        sender: 'support',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages(prev => [...prev, supportMessage]);
    }, 1000);
  };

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
            <h1 className="text-white">Help & Support</h1>
            <p className="text-white/80 text-sm">We're here to help 24/7</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {[
            { key: 'faq', label: 'FAQs', icon: HelpCircle },
            { key: 'contact', label: 'Contact', icon: Phone },
            { key: 'chat', label: 'Chat', icon: MessageCircle },
          ].map((tab) => (
            <motion.button
              key={tab.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedTab(tab.key as any)}
              className={`flex-1 px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 ${
                selectedTab === tab.key
                  ? 'bg-white text-purple-600'
                  : 'bg-white/20 text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-6">
        {/* FAQs Tab */}
        {selectedTab === 'faq' && (
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-purple-600 transition-colors shadow-sm"
                placeholder="Search for help..."
              />
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-white text-gray-700 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {filteredFaqs.map((faq) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full p-5 text-left flex items-start justify-between"
                  >
                    <div className="flex-1 pr-4">
                      <span className="text-xs text-purple-600 mb-1 block">{faq.category}</span>
                      <p className="text-gray-900">{faq.question}</p>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedFaq === faq.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {expandedFaq === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0">
                          <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {selectedTab === 'contact' && (
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <Headphones className="w-8 h-8" />
                <div>
                  <h3 className="text-white text-lg">24/7 Support</h3>
                  <p className="text-white/80 text-sm">We're always here to help</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">Call Us</p>
                  <p className="text-gray-600 text-sm mb-3">Available 24/7 for assistance</p>
                  <a href="tel:+918123456789" className="text-purple-600">+91 8123 456 789</a>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">Email Us</p>
                  <p className="text-gray-600 text-sm mb-3">Response within 2 hours</p>
                  <a href="mailto:support@delivery.com" className="text-purple-600">support@delivery.com</a>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">Live Chat</p>
                  <p className="text-gray-600 text-sm mb-3">Chat with our support team</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-600 text-sm">Online Now</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </motion.div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-gray-600" />
                <p className="text-gray-900">Support Hours</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="text-gray-900">24/7</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday - Sunday</span>
                  <span className="text-gray-900">24/7</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Chat Tab */}
        {selectedTab === 'chat' && (
          <div className="h-[calc(100vh-280px)] flex flex-col">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {chatMessages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl rounded-tr-sm'
                      : 'bg-white text-gray-900 rounded-2xl rounded-tl-sm shadow-md'
                  } px-4 py-3`}>
                    <p className="text-sm mb-1">{message.text}</p>
                    <p className={`text-xs ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}>
                      {message.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="bg-white rounded-2xl shadow-lg p-3 flex items-center gap-3">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1 px-4 py-3 bg-gray-50 rounded-xl focus:outline-none"
                placeholder="Type your message..."
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center disabled:opacity-50"
              >
                <Send className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

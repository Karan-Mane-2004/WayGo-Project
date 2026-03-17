import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, Mail, ArrowRight, Package, Truck, Shield } from 'lucide-react';
import { userApi } from '../utils/api';

interface LoginPageProps {
  onLogin: (user: any) => void;
  onShowRegistration: () => void;
}

export function LoginPage({ onLogin, onShowRegistration }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'customer' | 'driver' | 'admin'>('customer');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const roles = [
    { id: 'customer', name: 'Customer', icon: User, color: 'from-blue-500 to-purple-500' },
    { id: 'driver', name: 'Driver', icon: Truck, color: 'from-green-500 to-teal-500' },
    { id: 'admin', name: 'Admin', icon: Shield, color: 'from-orange-500 to-red-500' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await userApi.login({ email, password, role: selectedRole });
      
      if (result.success && result.data?.user) {
        console.log('Login successful:', result.data.user);
        onLogin(result.data.user);
      } else {
        // Check if it's a network error (backend not available)
        if (result.error?.includes('Failed to fetch') || result.error?.includes('Network error')) {
          setError('Backend server is starting up. Please wait a moment and try again.');
          console.error('Backend connection error. The Supabase Edge Function may need to be deployed or is warming up.');
        } else {
          setError(result.error || 'Login failed. Please try again.');
        }
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Unable to connect to server. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/5 rounded-full"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <motion.div
            className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-2xl flex items-center justify-center mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Package className="w-10 h-10 text-purple-600" />
          </motion.div>
          <h2 className="text-white mb-2">Welcome Back!</h2>
          <p className="text-white/80">Select your role to continue</p>
        </motion.div>

        {/* Role Selection */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6 grid grid-cols-3 gap-3"
        >
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <motion.button
                key={role.id}
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedRole(role.id as any)}
                className={`p-4 rounded-2xl transition-all ${
                  selectedRole === role.id
                    ? `bg-gradient-to-br ${role.color} shadow-lg`
                    : 'bg-white/10 backdrop-blur-sm'
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-1 ${
                  selectedRole === role.id ? 'text-white' : 'text-white/60'
                }`} />
                <p className={`text-xs ${
                  selectedRole === role.id ? 'text-white' : 'text-white/60'
                }`}>
                  {role.name}
                </p>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Login Form */}
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl"
        >
          <div className="space-y-5">
            {/* Email Input */}
            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="relative"
            >
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all"
                required
              />
            </motion.div>

            {/* Password Input */}
            <motion.div
              whileFocus={{ scale: 1.02 }}
              className="relative"
            >
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all"
                required
              />
            </motion.div>

            {/* Forgot Password */}
            <div className="text-right">
              <a href="#" className="text-white/80 text-sm hover:text-white transition-colors">
                Forgot Password?
              </a>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-500/20 border border-red-500/50 text-white px-4 py-3 rounded-xl text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Login Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02 }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              className={`w-full bg-white py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all group ${
                isLoading ? 'opacity-70 cursor-not-allowed' : 'text-purple-600'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-purple-600">Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </>
              )}
            </motion.button>
          </div>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-white/80 text-sm">
              Don't have an account?{' '}
              <button 
                onClick={onShowRegistration}
                className="text-white hover:underline"
              >
                Register Now
              </button>
            </p>
          </div>
        </motion.form>

        {/* Quick Login for Demo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6"
        >
         
        </motion.div>
      </motion.div>
    </div>
  );
}
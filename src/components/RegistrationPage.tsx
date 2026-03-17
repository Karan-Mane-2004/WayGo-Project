import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, Lock, Mail, Phone, MapPin, 
  ArrowRight, Upload, Eye, EyeOff, CheckCircle, Package, Home, Truck, Shield
} from 'lucide-react';
import { userApi } from '../utils/api';

interface RegistrationPageProps {
  onRegister: () => void;
  onBackToLogin: () => void;
}

export function RegistrationPage({ onRegister, onBackToLogin }: RegistrationPageProps) {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<'customer' | 'driver' | 'admin'>('customer');
  
  // Common fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Profile photo
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  const roles = [
    { id: 'customer', name: 'Customer', icon: User, color: 'from-blue-500 to-purple-500' },
    { id: 'driver', name: 'Driver', icon: Truck, color: 'from-green-500 to-teal-500' },
    { id: 'admin', name: 'Admin', icon: Shield, color: 'from-orange-500 to-red-500' },
  ];

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep1 = () => {
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      alert('Please fill all required fields');
      return false;
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return false;
    }
    if (password.length < 6) {
      alert('Password must be at least 6 characters');
      return false;
    }
    if (phone.length < 10) {
      alert('Please enter a valid phone number');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!address || !city || !state || !pincode) {
      alert('Please fill all address fields');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setIsLoading(true);
      setError('');
      
      try {
        const userData = {
          name: fullName,
          email,
          phone,
          password,
          role: selectedRole,
        };
        
        const result = await userApi.register(userData);
        
        if (result.success) {
          alert('Registration successful! Please login.');
          onRegister();
          onBackToLogin();
        } else {
          setError(result.error || 'Registration failed');
          alert(result.error || 'Registration failed. Please try again.');
        }
      } catch (err: any) {
        console.error('Registration error:', err);
        setError('An unexpected error occurred');
        alert('An unexpected error occurred. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center px-6 py-8 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {[...Array(15)].map((_, i) => (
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
        {/* Logo & Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6"
        >
          <motion.div
            className="w-20 h-20 mx-auto bg-white rounded-2xl shadow-2xl flex items-center justify-center mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Package className="w-10 h-10 text-purple-600" />
          </motion.div>
          <h2 className="text-white mb-2">Create Account</h2>
          <p className="text-white/80 text-sm">Join QuickMove Express</p>
          
          {/* Progress Indicator */}
          <div className="flex gap-2 justify-center mt-4">
            <div className={`h-1 w-20 rounded-full ${step >= 1 ? 'bg-white' : 'bg-white/30'}`} />
            <div className={`h-1 w-20 rounded-full ${step >= 2 ? 'bg-white' : 'bg-white/30'}`} />
          </div>
          <p className="text-white/60 text-xs mt-2">Step {step} of 2</p>
        </motion.div>

        {/* Registration Form */}
        <motion.form
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          onSubmit={step === 2 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }}
          className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-2xl max-h-[600px] overflow-y-auto"
        >
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Profile Photo */}
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/40 overflow-hidden flex items-center justify-center cursor-pointer"
                  >
                    {profilePhoto ? (
                      <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <Upload className="w-10 h-10 text-white/60" />
                    )}
                  </motion.div>
                  <label htmlFor="photo-upload" className="absolute bottom-0 right-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-700 transition-colors">
                    <Upload className="w-4 h-4 text-white" />
                    <input
                      id="photo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Role Selection */}
              <div className="mb-4">
                <p className="text-white/80 text-sm mb-2 text-center">Select Account Type</p>
                <div className="grid grid-cols-3 gap-2">
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <motion.button
                        key={role.id}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedRole(role.id as any)}
                        className={`p-3 rounded-xl transition-all ${
                          selectedRole === role.id
                            ? `bg-gradient-to-br ${role.color} shadow-lg`
                            : 'bg-white/10'
                        }`}
                      >
                        <Icon className={`w-5 h-5 mx-auto mb-1 ${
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
                </div>
              </div>

              {/* Full Name */}
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password *"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-10 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm Password *"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-10 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Next Button */}
              <motion.button
                type="button"
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-purple-600 py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all"
              >
                <span>Next Step</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {/* Step 2: Address Details */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Address */}
              <div className="relative">
                <Home className="absolute left-4 top-4 w-5 h-5 text-white/60" />
                <textarea
                  placeholder="Complete Address *"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-white/60 transition-all resize-none"
                  required
                />
              </div>

              {/* City & State */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                  <input
                    type="text"
                    placeholder="City *"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-white/60 transition-all"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="State *"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 px-4 focus:outline-none focus:border-white/60 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Pincode */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Pincode *"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  maxLength={6}
                  className="w-full bg-white/20 border-2 border-white/30 text-white placeholder-white/60 rounded-xl py-3 px-4 focus:outline-none focus:border-white/60 transition-all"
                  required
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <motion.button
                  type="button"
                  onClick={() => setStep(1)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-white/20 border-2 border-white/40 text-white py-4 rounded-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  Back
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-white text-purple-600 py-4 rounded-xl flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Register</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.form>

        {/* Back to Login */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center"
        >
          <p className="text-white/80 text-sm">
            Already have an account?{' '}
            <button 
              onClick={onBackToLogin}
              className="text-white hover:underline"
            >
              Sign In
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
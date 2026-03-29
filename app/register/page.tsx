'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  CheckCircle, 
  XCircle,
  Sparkles,
  Shield,
  MessageCircle
} from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading } = useAuthStore();
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  
  // Validation
  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'username':
        if (value.length < 3) return 'Username must be at least 3 characters';
        if (value.length > 30) return 'Username cannot exceed 30 characters';
        if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Username can only contain letters, numbers, and underscores';
        return '';
      case 'email':
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address';
        return '';
      case 'password':
        if (value.length < 6) return 'Password must be at least 6 characters';
        if (!/(?=.*[A-Z])/.test(value)) return 'Password must contain at least one uppercase letter';
        if (!/(?=.*[0-9])/.test(value)) return 'Password must contain at least one number';
        return '';
      case 'confirmPassword':
        if (value !== formData.password) return 'Passwords do not match';
        return '';
      default:
        return '';
    }
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof typeof formData]);
      if (error) newErrors[key] = error;
    });
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ username: true, email: true, password: true, confirmPassword: true });
      return;
    }
    
    try {
      await register(formData.username, formData.email, formData.password);
      router.push('/chat');
    } catch (err: unknown) {
      const errorMessage = axios.isAxiosError(err)
        ? (err.response?.data as { error?: string } | undefined)?.error || 'Registration failed'
        : 'Registration failed';
      if (errorMessage.includes('username')) {
        setErrors(prev => ({ ...prev, username: errorMessage }));
      } else if (errorMessage.includes('email')) {
        setErrors(prev => ({ ...prev, email: errorMessage }));
      } else {
        setErrors(prev => ({ ...prev, general: errorMessage }));
      }
    }
  };
  
  const getFieldStatus = (name: string) => {
    if (!touched[name]) return null;
    if (errors[name]) return 'error';
    if (formData[name as keyof typeof formData]) return 'success';
    return null;
  };
  
  return (
    <div className="min-h-screen overflow-hidden bg-[#050506]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#0a1620_0%,transparent_50%)] opacity-70" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,#1c1c22_1px,transparent_1px),linear-gradient(to_bottom,#1c1c22_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_45%,black,transparent)]"
        aria-hidden
      />
      
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="relative rounded-2xl border border-white/[0.08] bg-[#0a0a0c] p-8">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/15 ring-1 ring-cyan-500/25">
                    <MessageCircle className="h-6 w-6 text-cyan-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Tailchat</h2>
                    <p className="text-sm text-gray-500">Professional Communication</p>
                  </div>
                </div>
                
                {/* Features */}
                <div className="space-y-6">
                  <h3 className="text-3xl font-semibold leading-tight text-white">
                    Join the future of{' '}
                    <span className="text-cyan-400">professional communication</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { icon: Shield, text: "End-to-end encrypted conversations" },
                      { icon: Sparkles, text: "Real-time messaging with 42ms latency" },
                      { icon: MessageCircle, text: "Rich media sharing & voice messages" },
                      { icon: User, text: "Connect with teams worldwide" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 ring-1 ring-cyan-500/15">
                          <item.icon className="h-4 w-4 text-cyan-400/90" />
                        </div>
                        <span className="text-gray-300">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Stats */}
                <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-8">
                  <div className="text-center">
                    <p className="text-2xl font-semibold tabular-nums text-white">42ms</p>
                    <p className="text-xs text-neutral-500">Latency</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-semibold tabular-nums text-white">2,184+</p>
                    <p className="text-xs text-neutral-500">Members</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-semibold tabular-nums text-white">99.9%</p>
                    <p className="text-xs text-neutral-500">Uptime</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Right Side - Registration Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md mx-auto"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0c]/95 p-8 shadow-2xl shadow-black/40 backdrop-blur-sm">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/15 ring-1 ring-cyan-500/25">
                  <User className="h-7 w-7 text-cyan-400" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Create an account</h1>
                <p className="text-gray-400 text-sm">Join Tailchat and start collaborating</p>
              </div>
              
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Username Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-10 py-3 bg-white/5 border rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 transition-all ${
                        getFieldStatus('username') === 'error'
                          ? 'border-red-500 focus:ring-red-500/20'
                          : getFieldStatus('username') === 'success'
                          ? 'border-green-500 focus:ring-green-500/20'
                          : 'border-white/[0.08] focus:border-cyan-500/50 focus:ring-cyan-500/15'
                      }`}
                      placeholder="johndoe"
                    />
                    {getFieldStatus('username') === 'success' && (
                      <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" />
                    )}
                    {getFieldStatus('username') === 'error' && (
                      <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                  {errors.username && touched.username && (
                    <p className="mt-1 text-xs text-red-400">{errors.username}</p>
                  )}
                </div>
                
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-10 py-3 bg-white/5 border rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 transition-all ${
                        getFieldStatus('email') === 'error'
                          ? 'border-red-500 focus:ring-red-500/20'
                          : getFieldStatus('email') === 'success'
                          ? 'border-green-500 focus:ring-green-500/20'
                          : 'border-white/[0.08] focus:border-cyan-500/50 focus:ring-cyan-500/15'
                      }`}
                      placeholder="john@example.com"
                    />
                    {getFieldStatus('email') === 'success' && (
                      <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-500" />
                    )}
                    {getFieldStatus('email') === 'error' && (
                      <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-red-500" />
                    )}
                  </div>
                  {errors.email && touched.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
                
                {/* Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 transition-all ${
                        getFieldStatus('password') === 'error'
                          ? 'border-red-500 focus:ring-red-500/20'
                          : getFieldStatus('password') === 'success'
                          ? 'border-green-500 focus:ring-green-500/20'
                          : 'border-white/[0.08] focus:border-cyan-500/50 focus:ring-cyan-500/15'
                      }`}
                      placeholder="••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                  )}
                  {touched.password && !errors.password && formData.password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-1.5 h-1.5 rounded-full ${formData.password.length >= 6 ? 'bg-green-500' : 'bg-gray-600'}`} />
                        <span className={formData.password.length >= 6 ? 'text-green-400' : 'text-gray-500'}>
                          At least 6 characters
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-1.5 h-1.5 rounded-full ${/(?=.*[A-Z])/.test(formData.password) ? 'bg-green-500' : 'bg-gray-600'}`} />
                        <span className={/(?=.*[A-Z])/.test(formData.password) ? 'text-green-400' : 'text-gray-500'}>
                          One uppercase letter
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <div className={`w-1.5 h-1.5 rounded-full ${/(?=.*[0-9])/.test(formData.password) ? 'bg-green-500' : 'bg-gray-600'}`} />
                        <span className={/(?=.*[0-9])/.test(formData.password) ? 'text-green-400' : 'text-gray-500'}>
                          One number
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Confirm Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 transition-all ${
                        getFieldStatus('confirmPassword') === 'error'
                          ? 'border-red-500 focus:ring-red-500/20'
                          : getFieldStatus('confirmPassword') === 'success'
                          ? 'border-green-500 focus:ring-green-500/20'
                          : 'border-white/[0.08] focus:border-cyan-500/50 focus:ring-cyan-500/15'
                      }`}
                      placeholder="••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && touched.confirmPassword && (
                    <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>
                  )}
                </div>
                
                {/* General Error */}
                {errors.general && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <p className="text-sm text-red-400 text-center">{errors.general}</p>
                  </div>
                )}
                
                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3 font-semibold text-[#050506] transition hover:bg-cyan-400 disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
              
              {/* Login Link */}
              <p className="mt-6 text-center text-sm text-gray-400">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-cyan-400 transition-colors hover:text-cyan-300">
                  Sign in
                </Link>
              </p>
              
              {/* Terms */}
              <p className="mt-4 text-center text-xs text-gray-500">
                By creating an account, you agree to our{' '}
                <Link href="/terms" className="text-cyan-400/90 hover:text-cyan-300">
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-cyan-400/90 hover:text-cyan-300">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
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
  ArrowRight, 
  MessageCircle,
  Shield,
  User,
  Zap,
} from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(formData.email, formData.password);
      router.push('/chat');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { error?: string } | undefined)?.error ||
            'Login failed. Please check your credentials.'
        );
      } else {
        setError('Login failed. Please check your credentials.');
      }
    }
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
                    <p className="text-sm text-neutral-500">Professional Communication</p>
                  </div>
                </div>
                
                {/* Features */}
                <div className="space-y-6">
                  <h3 className="text-3xl font-semibold leading-tight text-white">
                    Welcome back to your{' '}
                    <span className="text-cyan-400">professional flow.</span>
                  </h3>
                  
                  <div className="space-y-4">
                    {[
                      { icon: Shield, text: "Resume your secure conversations" },
                      { icon: Zap, text: "Uninterrupted 42ms low latency" },
                      { icon: User, text: "Reconnect with your worldwide team" },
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
                        <span className="text-neutral-300">{item.text}</span>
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
          
          {/* Right Side - Login Form */}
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
                  <Lock className="h-7 w-7 text-cyan-400" />
                </div>
                <h1 className="text-2xl font-bold text-white mb-2">Sign into Tailchat</h1>
                <p className="text-neutral-400 text-sm">Welcome back. Please enter your details.</p>
              </div>
              
              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
                
                {/* Password Field */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="block text-sm font-medium text-neutral-300">
                      Password
                    </label>
                    <Link href="#" className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-12 py-3 bg-white/[0.03] border border-white/[0.08] rounded-xl text-white placeholder:text-neutral-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all"
                      placeholder="••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                
                {/* Error */}
                {error && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <p className="text-sm text-red-400 text-center">{error}</p>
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
                      <span>Sign In</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
              
              {/* Register Link */}
              <p className="mt-6 text-center text-sm text-neutral-400">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="font-medium text-cyan-400 transition-colors hover:text-cyan-300">
                  Register now
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
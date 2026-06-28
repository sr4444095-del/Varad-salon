/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Phone, Sparkles, AlertCircle, Chrome } from 'lucide-react';

interface AuthFormProps {
  onSuccess?: () => void;
}

export default function AuthForm({ onSuccess }: AuthFormProps) {
  const { signInWithGoogle, signUpWithEmail, signInWithEmail } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignUp) {
        if (!name.trim()) throw new Error('Please enter your full name');
        if (!phone.trim()) throw new Error('Please enter your phone number');
        if (!/^\+?[0-9\s-]{10,14}$/.test(phone.trim())) throw new Error('Please enter a valid phone number');
        if (password.length < 6) throw new Error('Password must be at least 6 characters');
        
        await signUpWithEmail(email, password, name, phone);
      } else {
        await signInWithEmail(email, password);
      }
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error(err);
      let errMsg = err.message || 'An error occurred during authentication';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        errMsg = 'Invalid email or password. Please check your credentials or register if you do not have an account yet.';
      } else if (err.code === 'auth/email-already-in-use') {
        errMsg = 'This email is already registered';
      } else if (err.code === 'auth/weak-password') {
        errMsg = 'Password must be at least 6 characters long';
      } else if (err.code === 'auth/invalid-email') {
        errMsg = 'Invalid email address format';
      } else if (err.code === 'auth/unauthorized-domain') {
        errMsg = `This domain is not authorized in your Firebase console. Please go to your Firebase Console -> Authentication -> Settings -> Authorized domains, and whitelist: ${window.location.hostname}`;
      } else if (err.code === 'auth/network-request-failed' || errMsg.includes('network-request-failed')) {
        errMsg = 'Network request failed. This often happens because the app is running in a preview iframe, and your browser blocks cross-origin authorization. Please open the app in a new tab using the button in the top-right corner of your screen, and try signing in there!';
      }
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      if (onSuccess) onSuccess();
    } catch (err: any) {
      console.error(err);
      let errMsg = err.message || 'Google authentication failed';
      if (err.code === 'auth/unauthorized-domain') {
        errMsg = `This domain is not authorized in your Firebase console. Please go to your Firebase Console -> Authentication -> Settings -> Authorized domains, and whitelist: ${window.location.hostname}`;
      } else if (err.code === 'auth/network-request-failed' || errMsg.includes('network-request-failed')) {
        errMsg = 'Network request failed. This often happens because the app is running in a preview iframe, and your browser blocks cross-origin authorization. Please open the app in a new tab using the button in the top-right corner of your screen, and try signing in there!';
      }
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-1.5">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-50 border border-gold-200 text-gold-600 mb-3">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <h4 className="text-xl font-bold text-charcoal-900 font-serif">
          {isSignUp ? 'Create Your Profile' : 'Welcome to Varad Salon'}
        </h4>
        <p className="text-xs text-charcoal-500 mt-1">
          {isSignUp 
            ? 'Sign up to manage and view your luxury grooming bookings.' 
            : 'Sign in to access your details and book premium sessions.'}
        </p>
      </div>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {isSignUp && (
          <>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-charcoal-700 block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Vivek Shinde"
                  className="w-full pl-9 pr-4 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-charcoal-700 block">Mobile Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 86682 99659"
                  className="w-full pl-9 pr-4 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                />
              </div>
            </div>
          </>
        )}

        <div className="space-y-1">
          <label className="text-xs font-semibold text-charcoal-700 block">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vivek@example.com"
              className="w-full pl-9 pr-4 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-charcoal-700 block">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 w-4 h-4" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-9 pr-4 py-2 border border-charcoal-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-gold-500 hover:bg-gold-600 disabled:bg-gold-300 text-charcoal-900 font-bold text-xs tracking-wider rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 mt-2"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-charcoal-900 border-t-transparent rounded-full animate-spin" />
          ) : isSignUp ? (
            'SIGN UP & REGISTER'
          ) : (
            'SIGN IN'
          )}
        </button>
      </form>

      {/* Social SSO login */}
      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-charcoal-150"></div>
        </div>
        <span className="relative px-3 bg-white text-[10px] uppercase text-charcoal-400 tracking-wider font-semibold">
          Or Continue With
        </span>
      </div>

      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full py-2.5 bg-white border border-charcoal-200 hover:bg-offwhite text-charcoal-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
      >
        <Chrome className="w-4 h-4 text-red-500" />
        <span>Continue with Google</span>
      </button>

      <div className="text-center mt-6 text-xs text-charcoal-500">
        {isSignUp ? 'Already registered? ' : 'First time visiting? '}
        <button
          onClick={() => {
            setIsSignUp(!isSignUp);
            setError('');
          }}
          className="text-gold-600 font-bold hover:underline focus:outline-none"
        >
          {isSignUp ? 'Sign In' : 'Create Profile'}
        </button>
      </div>
    </div>
  );
}

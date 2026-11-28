import React, { useState } from 'react';
import { User, Smartphone, CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { UserProfile } from '../types';

interface ProfileModalProps {
  lang: Language;
  user: UserProfile;
  onClose: () => void;
  onUpdateUser: (updated: UserProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  lang,
  user,
  onClose,
  onUpdateUser
}) => {
  const [step, setStep] = useState<'mobile' | 'otp' | 'profile'>('mobile');
  const [mobile, setMobile] = useState(user.mobile || '');
  const [otp, setOtp] = useState('');
  const [fullName, setFullName] = useState(user.fullName || 'Rajesh Sharma');
  const [email, setEmail] = useState(user.email || 'rajesh.sharma@gmail.com');
  const [city, setCity] = useState(user.city || 'New Delhi');

  const t = translations[lang];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      alert('Please enter a valid 4 or 6 digit OTP (e.g., 1234)');
      return;
    }
    setStep('profile');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      mobile,
      fullName,
      email,
      idType: 'Aadhaar Card',
      idNumber: '**** **** 4821',
      city,
      isLoggedIn: true
    });
    onClose();
  };

  const handleLogout = () => {
    onUpdateUser({
      mobile: '',
      fullName: '',
      email: '',
      idType: '',
      idNumber: '',
      city: '',
      isLoggedIn: false
    });
    setStep('mobile');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-amber-500/30 text-stone-100 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-stone-800 text-stone-300 hover:bg-stone-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-amber-600/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
            <User className="w-7 h-7" />
          </div>
          <h2 className="font-['Cinzel'] font-bold text-xl text-amber-200">
            {user.isLoggedIn ? 'Devotee Profile' : (lang === 'hi' ? 'मोबाइल नंबर लॉगिन' : 'Devotee Login / Register')}
          </h2>
          <p className="text-xs text-stone-400">
            {user.isLoggedIn ? 'Manage your pilgrimage profile and saved details' : 'Secure OTP verification for stay reservations'}
          </p>
        </div>

        {user.isLoggedIn && step !== 'profile' ? (
          <div className="space-y-4">
            <div className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-stone-400">Full Name:</span>
                <span className="font-bold text-white">{user.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Mobile Number:</span>
                <span className="font-bold text-amber-300">+91 {user.mobile}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Email:</span>
                <span className="text-stone-200">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">City:</span>
                <span className="text-stone-200">{user.city}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep('profile')}
                className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-200 py-2.5 rounded-xl text-xs font-bold transition-colors"
              >
                Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 py-2.5 rounded-xl text-xs font-bold transition-colors border border-rose-500/30"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <>
            {step === 'mobile' && (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Enter Mobile Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                    <input 
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl text-xs font-bold shadow-lg transition-colors"
                >
                  Get 6-Digit OTP
                </button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="bg-amber-950/40 p-3 rounded-xl border border-amber-500/30 text-xs text-amber-200 text-center">
                  OTP sent to +91 {mobile}. (Prototype demo OTP: <strong className="text-white">1234</strong>)
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Enter OTP</label>
                  <input 
                    type="text"
                    maxLength={6}
                    placeholder="1234"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-2.5 text-xs text-stone-100 text-center tracking-widest font-bold focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl text-xs font-bold shadow-lg transition-colors"
                >
                  Verify & Login
                </button>
              </form>
            )}

            {step === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Full Name</label>
                  <input 
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">Email Address</label>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1">City / State</label>
                  <input 
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl text-xs font-bold shadow-lg transition-colors"
                >
                  Save Profile
                </button>
              </form>
            )}
          </>
        )}

      </div>
    </div>
  );
};

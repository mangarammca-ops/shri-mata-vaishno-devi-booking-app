import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Users, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Building2, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  User,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, translations } from '../utils/translations';
import { Accommodation, Booking, DevoteeDetail, UserProfile } from '../types';

interface BookingModalProps {
  lang: Language;
  accommodation: Accommodation;
  user: UserProfile;
  onClose: () => void;
  onBookingComplete: (newBooking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  lang,
  accommodation,
  user,
  onClose,
  onBookingComplete
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [checkInDate, setCheckInDate] = useState('2026-06-10');
  const [checkOutDate, setCheckOutDate] = useState('2026-06-12');
  const [nights, setNights] = useState(2);
  const [guestsCount, setGuestsCount] = useState(Math.min(2, accommodation.maxGuests));
  
  const [primaryMobile, setPrimaryMobile] = useState(user.mobile || '9876543210');
  
  const [devotees, setDevotees] = useState<DevoteeDetail[]>([
    {
      fullName: user.fullName || 'Rajesh Sharma',
      age: 38,
      gender: 'Male',
      idType: 'Aadhaar Card',
      idNumber: '4821 9324 1189'
    }
  ]);

  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking'>('UPI');
  const [upiId, setUpiId] = useState('devotee@okaxis');
  const [isProcessing, setIsProcessing] = useState(false);

  const t = translations[lang];

  // Update devotees array when guestsCount changes
  const handleGuestsChange = (count: number) => {
    setGuestsCount(count);
    const updated = [...devotees];
    if (count > updated.length) {
      for (let i = updated.length; i < count; i++) {
        updated.push({
          fullName: `Devotee ${i + 1}`,
          age: 30,
          gender: 'Male',
          idType: 'Aadhaar Card',
          idNumber: '1234 5678 9012'
        });
      }
    } else {
      updated.splice(count);
    }
    setDevotees(updated);
  };

  const handleDevoteeChange = (index: number, field: keyof DevoteeDetail, value: any) => {
    const updated = [...devotees];
    updated[index] = { ...updated[index], [field]: value };
    setDevotees(updated);
  };

  const baseAmount = accommodation.pricePerNight * nights;
  const gst = Math.round(baseAmount * 0.12);
  const totalAmount = baseAmount + gst;

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);

      // Trigger Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      const randomRef = `VD-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      const newBooking: Booking = {
        id: `b-${Date.now()}`,
        bookingRef: randomRef,
        accommodationId: accommodation.id,
        accommodationName: accommodation.name,
        buildingName: accommodation.buildingName,
        category: accommodation.category,
        checkInDate,
        checkOutDate,
        nights,
        guestsCount,
        devotees,
        primaryMobile,
        totalAmount,
        paymentMethod,
        paymentStatus: 'Paid',
        bookingStatus: 'Confirmed',
        createdAt: new Date().toLocaleString()
      };

      onBookingComplete(newBooking);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-stone-900 border border-amber-500/30 text-stone-100 rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative">
        
        {/* Header */}
        <div className="sticky top-0 z-20 bg-stone-900/95 backdrop-blur-md px-6 py-4 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Cinzel'] font-bold text-base text-amber-300">
                {lang === 'hi' ? 'निवास बुकिंग प्रक्रिया' : 'Secure Accommodation Booking'}
              </h2>
              <p className="text-[11px] text-stone-400">{accommodation.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Progress Bar */}
        <div className="px-6 py-4 bg-stone-950/60 border-b border-stone-800 flex items-center justify-between text-xs font-semibold">
          <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-amber-400' : 'text-stone-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-amber-600 text-white' : 'bg-stone-800'}`}>1</span>
            <span>Dates & Guests</span>
          </div>
          <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-amber-400' : 'text-stone-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-amber-600 text-white' : 'bg-stone-800'}`}>2</span>
            <span>Devotee Details</span>
          </div>
          <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-amber-400' : 'text-stone-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 3 ? 'bg-amber-600 text-white' : 'bg-stone-800'}`}>3</span>
            <span>Summary</span>
          </div>
          <div className={`flex items-center gap-1.5 ${step >= 4 ? 'text-amber-400' : 'text-stone-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 4 ? 'bg-amber-600 text-white' : 'bg-stone-800'}`}>4</span>
            <span>Payment</span>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-8 space-y-6">

          {/* STEP 1: Dates & Guests */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h3 className="font-['Cinzel'] font-bold text-lg text-amber-200">
                {lang === 'hi' ? 'तारीख और यात्रियों की संख्या चुनें' : 'Select Check-in Dates & Pilgrims'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Check-in Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                    <input 
                      type="date"
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-1.5">Check-out Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                    <input 
                      type="date"
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">Number of Nights</label>
                <input 
                  type="number"
                  min={1}
                  max={15}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">Number of Guests (Max {accommodation.maxGuests})</label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                  <select 
                    value={guestsCount}
                    onChange={(e) => handleGuestsChange(Number(e.target.value))}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                  >
                    {[...Array(accommodation.maxGuests)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} Pilgrim{i > 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-stone-950 p-4 rounded-xl border border-amber-500/20 flex items-center justify-between">
                <div>
                  <span className="text-xs text-stone-400">Total Estimated Tariff</span>
                  <div className="font-['Cinzel'] font-bold text-amber-300 text-xl">₹{baseAmount}</div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Devotee & ID Proof Details */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <h3 className="font-['Cinzel'] font-bold text-lg text-amber-200">
                  {lang === 'hi' ? 'श्रद्धालु और आईडी विवरण' : 'Devotee & Government ID Proof Details'}
                </h3>
                <span className="text-xs text-stone-400">Mandatory for Shrine Board verification</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1.5">Primary Mobile Number (for SMS & WhatsApp Confirmation)</label>
                <div className="relative">
                  <Smartphone className="absolute left-3.5 top-3 w-4 h-4 text-amber-400" />
                  <input 
                    type="text"
                    value={primaryMobile}
                    onChange={(e) => setPrimaryMobile(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                    placeholder="9876543210"
                  />
                </div>
              </div>

              <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                {devotees.map((dev, idx) => (
                  <div key={idx} className="bg-stone-950 p-4 rounded-2xl border border-stone-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" /> Devotee #{idx + 1}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input 
                        type="text"
                        placeholder="Full Name (as per ID)"
                        value={dev.fullName}
                        onChange={(e) => handleDevoteeChange(idx, 'fullName', e.target.value)}
                        className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="number"
                          placeholder="Age"
                          value={dev.age}
                          onChange={(e) => handleDevoteeChange(idx, 'age', Number(e.target.value))}
                          className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        />
                        <select 
                          value={dev.gender}
                          onChange={(e) => handleDevoteeChange(idx, 'gender', e.target.value)}
                          className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select 
                        value={dev.idType}
                        onChange={(e) => handleDevoteeChange(idx, 'idType', e.target.value)}
                        className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Aadhaar Card">Aadhaar Card</option>
                        <option value="Voter ID">Voter ID</option>
                        <option value="PAN Card">PAN Card</option>
                        <option value="Passport">Passport</option>
                      </select>
                      <input 
                        type="text"
                        placeholder="ID Number (e.g. 4821 9324)"
                        value={dev.idNumber}
                        onChange={(e) => handleDevoteeChange(idx, 'idNumber', e.target.value)}
                        className="bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <span>Review Summary</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Booking Summary */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h3 className="font-['Cinzel'] font-bold text-lg text-amber-200">
                {lang === 'hi' ? 'बुकिंग सारांश' : 'Complete Booking Summary'}
              </h3>

              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-4">
                <div className="flex justify-between items-start border-b border-stone-800 pb-3">
                  <div>
                    <span className="text-[10px] bg-amber-600/20 text-amber-300 px-2 py-0.5 rounded-full font-semibold">
                      {accommodation.buildingName}
                    </span>
                    <h4 className="font-['Cinzel'] font-bold text-base text-white mt-1">{accommodation.name}</h4>
                    <p className="text-xs text-stone-400">{accommodation.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-stone-400">{nights} Night(s)</span>
                    <div className="font-bold text-amber-300 text-lg">₹{baseAmount}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-stone-300 py-2 border-b border-stone-800">
                  <div>
                    <span className="text-stone-500 block">Check-in Date</span>
                    <span className="font-bold text-white">{checkInDate} (12:00 PM)</span>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Check-out Date</span>
                    <span className="font-bold text-white">{checkOutDate} (11:00 AM)</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="text-stone-400 block font-semibold">Devotees ({guestsCount}):</span>
                  {devotees.map((d, i) => (
                    <div key={i} className="text-stone-300 flex justify-between">
                      <span>{i + 1}. {d.fullName} ({d.gender}, {d.age} yrs)</span>
                      <span className="text-stone-400">{d.idType}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-800 pt-3 space-y-2 text-xs">
                  <div className="flex justify-between text-stone-400">
                    <span>Base Room Tariff</span>
                    <span>₹{baseAmount}</span>
                  </div>
                  <div className="flex justify-between text-stone-400">
                    <span>GST (12%)</span>
                    <span>₹{gst}</span>
                  </div>
                  <div className="flex justify-between text-stone-400">
                    <span>Pilgrim Welfare Fund</span>
                    <span className="text-emerald-400">Free</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-amber-300 pt-2 border-t border-stone-800">
                    <span>Total Amount Payable</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <span>Proceed to Payment</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Payment Simulation */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <h3 className="font-['Cinzel'] font-bold text-lg text-amber-200">
                {lang === 'hi' ? 'सुरक्षित भुगतान गेटवे' : 'Secure Payment Gateway'}
              </h3>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'UPI' ? 'bg-amber-600/20 border-amber-500 text-amber-300' : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">UPI / QR</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('Credit Card')}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'Credit Card' ? 'bg-amber-600/20 border-amber-500 text-amber-300' : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">Credit Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('Debit Card')}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'Debit Card' ? 'bg-amber-600/20 border-amber-500 text-amber-300' : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">Debit Card</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('Net Banking')}
                  className={`p-3 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    paymentMethod === 'Net Banking' ? 'bg-amber-600/20 border-amber-500 text-amber-300' : 'bg-stone-950 border-stone-800 text-stone-400'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">Net Banking</span>
                </button>
              </div>

              {/* Payment Details Container */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-stone-800 space-y-4">
                {paymentMethod === 'UPI' && (
                  <div className="space-y-4 text-center">
                    <div className="w-36 h-36 bg-white p-3 rounded-xl mx-auto flex items-center justify-center shadow-md">
                      <div className="w-full h-full border-2 border-dashed border-stone-800 flex flex-col items-center justify-center text-stone-900 font-bold text-[10px]">
                        <span>SCAN QR</span>
                        <span className="text-[8px] text-stone-600">GPay / PhonePe / Paytm</span>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-stone-400 mb-1">Or enter UPI ID / VPA</label>
                      <input 
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="bg-stone-900 border border-stone-700 rounded-xl px-4 py-2 text-xs text-stone-100 text-center w-full max-w-xs mx-auto focus:outline-none focus:border-amber-500"
                        placeholder="username@oksbi"
                      />
                    </div>
                  </div>
                )}

                {(paymentMethod === 'Credit Card' || paymentMethod === 'Debit Card') && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs text-stone-400 mb-1">Card Number</label>
                      <input type="text" placeholder="4532 •••• •••• 8921" className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-stone-400 mb-1">Expiry Date</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100" />
                      </div>
                      <div>
                        <label className="block text-xs text-stone-400 mb-1">CVV</label>
                        <input type="password" placeholder="•••" className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100" />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'Net Banking' && (
                  <div className="space-y-3">
                    <label className="block text-xs text-stone-400 mb-1">Select Bank</label>
                    <select className="w-full bg-stone-900 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100">
                      <option>State Bank of India (SBI)</option>
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>Punjab National Bank (PNB)</option>
                      <option>Axis Bank</option>
                    </select>
                  </div>
                )}

                <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-xs">
                  <span className="text-stone-400">Total Amount:</span>
                  <span className="font-bold text-amber-300 text-base">₹{totalAmount}</span>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(3)}
                  className="bg-stone-800 hover:bg-stone-700 text-stone-300 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-3 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  {isProcessing ? (
                    <span className="animate-pulse">Processing Payment...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>{t.payNow} (₹{totalAmount})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

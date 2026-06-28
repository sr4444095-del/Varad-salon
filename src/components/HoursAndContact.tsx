/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Send, CheckCircle, AlertTriangle } from 'lucide-react';
import { WORKING_HOURS_DATA } from '../data/salonData';

export default function HoursAndContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: { [key: string]: string } = {};

    if (!name.trim()) errs.name = 'Please tell us your name';
    if (!phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid phone number';
    }
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!message.trim()) errs.message = 'Please type a quick question or request';

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    // Mock API post
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // clear inputs
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  const handleWhatsAppChat = () => {
    const text = "Hello Varad Salon! I am browsing your contact page and would like to ask a quick question.";
    window.open(`https://wa.me/918668299659?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-0 w-72 h-72 bg-gold-50/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold block">
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 tracking-tight leading-tight">
            Plan Your Signature <br />
            <span className="italic text-gold-600 font-light font-serif">Salon Session</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact info & Weekly Schedule card */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-offwhite rounded-3xl p-6 md:p-8 border border-charcoal-100 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-lg text-charcoal-900 border-b border-beige pb-3">
                Varad Salon Headquarters
              </h3>

              {/* Direct Info List */}
              <div className="space-y-4 text-sm text-charcoal-800">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center shrink-0 border border-gold-200/40 mt-1">
                    <MapPin className="w-4.5 h-4.5 text-gold-600" />
                  </div>
                  <div>
                    <span className="text-xs text-charcoal-500 font-bold uppercase block">Address</span>
                    <p className="mt-0.5 leading-relaxed font-medium">
                      Chetana Tower, Darga Road, Zambad Estate, Shreya Nagar, Chhatrapati Sambhajinagar, Maharashtra 431005
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center shrink-0 border border-gold-200/40 mt-1">
                    <Phone className="w-4.5 h-4.5 text-gold-600" />
                  </div>
                  <div>
                    <span className="text-xs text-charcoal-500 font-bold uppercase block">Direct Hotlines</span>
                    <a href="tel:+918668299659" className="font-bold text-base hover:text-gold-600 transition-colors block mt-0.5">
                      +91 86682 99659
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-gold-50 flex items-center justify-center shrink-0 border border-gold-200/40 mt-1">
                    <Clock className="w-4.5 h-4.5 text-gold-600" />
                  </div>
                  <div>
                    <span className="text-xs text-charcoal-500 font-bold uppercase block">Salon Timings</span>
                    <p className="font-medium mt-0.5">Open Everyday: 9:00 AM – 9:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Interactive buttons */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <a
                  href="tel:+918668299659"
                  className="py-3 px-4 bg-charcoal-900 hover:bg-black text-gold-500 rounded-xl font-bold text-xs tracking-wider transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  CALL NOW
                </a>
                <button
                  onClick={handleWhatsAppChat}
                  className="py-3 px-4 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-xl font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  WHATSAPP CHAT
                </button>
              </div>
            </div>

            {/* Google Map Embedded Iframe Container */}
            <div className="rounded-3xl overflow-hidden border border-charcoal-100 shadow-md h-64 bg-offwhite relative">
              <iframe
                title="Varad Salon Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.5478440079974!2d75.31687251147571!3d19.859063781434316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb980fc27cb347%3A0xe53be865b214644e!2sVarad%20Salon!5e0!3m2!1sen!2sin!4v1719415510236!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Dynamic Weekly Schedule & Consultation Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-charcoal-100 shadow-xl space-y-6">
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-lg text-charcoal-900">
                  Send A Direct Consultation Request
                </h3>
                <p className="text-xs text-charcoal-500">
                  Have a specific question about balayage pricing or hair straightening products? Write to our stylists.
                </p>
              </div>

              {/* Form submit status panel */}
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex gap-3 text-emerald-800 text-xs"
                  >
                    <CheckCircle className="w-5 h-5 shrink-0 text-emerald-600" />
                    <div>
                      <h4 className="font-bold mb-0.5">Consultation Sent Successfully!</h4>
                      <p className="leading-relaxed">
                        Thank you for reaching out to Varad Salon. Our salon coordinator will review your request and call you back shortly.
                      </p>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="text-[10px] font-black uppercase text-emerald-700 hover:underline mt-2 tracking-wider block"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleFormSubmit}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-800">Your Name *</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setFormErrors({ ...formErrors, name: '' });
                          }}
                          placeholder="Anand Rao"
                          className={`w-full px-3.5 py-2.5 bg-offwhite border rounded-xl text-xs focus:outline-none focus:ring-1 ${
                            formErrors.name ? 'border-red-400 focus:ring-red-400' : 'border-charcoal-200 focus:ring-gold-500 focus:border-gold-500'
                          }`}
                        />
                        {formErrors.name && <p className="text-[10px] text-red-500">{formErrors.name}</p>}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-charcoal-800">Mobile Number *</label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            setFormErrors({ ...formErrors, phone: '' });
                          }}
                          placeholder="+91 94220 54321"
                          className={`w-full px-3.5 py-2.5 bg-offwhite border rounded-xl text-xs focus:outline-none focus:ring-1 ${
                            formErrors.phone ? 'border-red-400 focus:ring-red-400' : 'border-charcoal-200 focus:ring-gold-500 focus:border-gold-500'
                          }`}
                        />
                        {formErrors.phone && <p className="text-[10px] text-red-500">{formErrors.phone}</p>}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-charcoal-800">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setFormErrors({ ...formErrors, email: '' });
                        }}
                        placeholder="anand@gmail.com"
                        className="w-full px-3.5 py-2.5 bg-offwhite border border-charcoal-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                      />
                      {formErrors.email && <p className="text-[10px] text-red-500">{formErrors.email}</p>}
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-charcoal-800">Your Question or Inquiry *</label>
                      <textarea
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          setFormErrors({ ...formErrors, message: '' });
                        }}
                        placeholder="I would like to inquire about Keratin Treatments for wavy hair. Do you recommend a patch test?"
                        rows={3}
                        className={`w-full px-3.5 py-2.5 bg-offwhite border rounded-xl text-xs focus:outline-none focus:ring-1 resize-none ${
                          formErrors.message ? 'border-red-400 focus:ring-red-400' : 'border-charcoal-200 focus:ring-gold-500 focus:border-gold-500'
                        }`}
                      />
                      {formErrors.message && <p className="text-[10px] text-red-500">{formErrors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-charcoal-900 hover:bg-gold-500 text-gold-500 hover:text-white font-bold text-xs tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] disabled:opacity-50"
                    >
                      <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND INQUIRY'}</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Salon schedule weekly card */}
            <div className="bg-offwhite rounded-3xl p-6 border border-charcoal-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-beige pb-2">
                <Clock className="w-4.5 h-4.5 text-gold-500" />
                <h4 className="font-serif font-bold text-sm text-charcoal-900">Weekly Salon Operations</h4>
              </div>
              <div className="space-y-2 text-xs">
                {WORKING_HOURS_DATA.map((wh, idx) => (
                  <div key={idx} className="flex justify-between items-center text-charcoal-800 py-0.5">
                    <span className="font-medium">{wh.day}</span>
                    <span className="font-semibold text-charcoal-900 font-mono">{wh.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

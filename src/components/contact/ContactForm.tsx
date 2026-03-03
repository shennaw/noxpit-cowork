'use client';

import { useState, type FormEvent } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <div className="bg-white rounded-3xl p-10 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
      <h3 className="font-heading font-extrabold text-[22px] mb-6">Send us a message</h3>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">First Name</label>
            <input
              type="text"
              placeholder="John"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl font-[inherit] text-sm transition-colors bg-gray-100 focus:outline-none focus:border-future-blue focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Last Name</label>
            <input
              type="text"
              placeholder="Doe"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl font-[inherit] text-sm transition-colors bg-gray-100 focus:outline-none focus:border-future-blue focus:bg-white"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl font-[inherit] text-sm transition-colors bg-gray-100 focus:outline-none focus:border-future-blue focus:bg-white"
          />
        </div>
        <div className="mb-4">
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Subject</label>
          <input
            type="text"
            placeholder="Product inquiry"
            className="w-full px-4 py-3 border border-gray-200 rounded-xl font-[inherit] text-sm transition-colors bg-gray-100 focus:outline-none focus:border-future-blue focus:bg-white"
          />
        </div>
        <div className="mb-4">
          <label className="block text-[13px] font-semibold text-gray-700 mb-1.5">Message</label>
          <textarea
            placeholder="Tell us how we can help you..."
            className="w-full px-4 py-3 border border-gray-200 rounded-xl font-[inherit] text-sm transition-colors bg-gray-100 h-[120px] resize-y focus:outline-none focus:border-future-blue focus:bg-white"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 bg-future-blue text-white px-8 py-3.5 rounded-full font-heading font-bold text-sm tracking-[0.5px] uppercase border-none cursor-pointer transition-all duration-300 hover:bg-future-blue-dark hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,145,208,0.3)]"
        >
          {submitted ? 'Message Sent!' : 'Send Message'}
          {!submitted && (
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          )}
        </button>
      </form>
    </div>
  );
}

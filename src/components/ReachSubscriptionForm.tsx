'use client';

import Script from 'next/script';

export default function ReachSubscriptionForm() {
  return (
    <div className="mt-12 rounded-3xl bg-[#F8FAFC] border border-[#D1FAE5] p-8 sm:p-10 shadow-sm">
      <div className="max-w-2xl mx-auto text-center mb-6">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
          Stay Updated
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#6B7280] font-medium">
          Subscribe to get the latest updates, project showcases, and announcements.
        </p>
      </div>
      <div className="max-w-xl mx-auto">
        <div data-reach-form="7555b2dc-f475-4f79-9029-805d0b63f03a" />
      </div>
      <Script
        src="https://cdn-reach.hostinger.com/js/embed.js"
        strategy="afterInteractive"
      />
    </div>
  );
}

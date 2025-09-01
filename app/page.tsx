"use client";
import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { BadgeCheck, BarChart2, Users, Layers, Send } from "lucide-react";

const FEATURES = [
  {
    icon: <Layers className="text-blue-500 w-6 h-6" />,
    title: "Unified Dashboard",
    description: "Manage all your social accounts from one place, no switching browser tabs."
  },
  {
    icon: <Send className="text-blue-500 w-6 h-6" />,
    title: "Automated Scheduling",
    description: "Plan posts ahead, go live when your audience is online—automatically."
  },
  {
    icon: <BarChart2 className="text-blue-500 w-6 h-6" />,
    title: "In-depth Analytics",
    description: "Track engagement and growth across platforms with easy-to-understand stats."
  },
  {
    icon: <Users className="text-blue-500 w-6 h-6" />,
    title: "Effortless Switching",
    description: "Quickly toggle between multiple brand and personal accounts without re-authenticating."
  },
];

const TESTIMONIALS = [
  {
    name: "Samantha Lee",
    handle: "@samleecreates",
    quote: "TotalLink cut my posting effort in half. I can finally stay on top of all my socials and dive deep into what works!",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Chris Nguyen",
    handle: "@chris4marketing",
    quote: "A gamechanger for my agency. Scheduling posts and reviewing analytics is now a breeze. Clients love the results.",
    avatar: "https://randomuser.me/api/portraits/men/34.jpg"
  }
];

const FAQS = [
  {
    q: "Which platforms does TotalLink support?",
    a: "You can connect Facebook, Instagram, Twitter/X, LinkedIn, and TikTok accounts. More coming soon!"
  },
  {
    q: "Is TotalLink safe to use?",
    a: "Absolutely. We use secure, industry-standard API integrations and never post without your permission."
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes—all new users enjoy a 14-day free trial with full feature access."
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes! No contracts, cancel or change your plan at any time from your dashboard."
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#111827] flex flex-col font-inter">
      {/* --- Navbar --- */}
      <nav
        className="w-full px-6 sm:px-8 py-5 flex items-center justify-between bg-white dark:bg-[#111827] border-b border-gray-100 dark:border-blue-950/40"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center space-x-2 focus:outline-none" aria-label="TotalLink Home">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center shadow-sm">
            <Layers className="text-white w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-bold text-lg text-gray-800 dark:text-white tracking-tight">TotalLink</span>
        </Link>
        <div className="flex gap-2">
          <Link href="/signup" aria-label="Sign up">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white px-4 font-semibold transition-all duration-150 shadow-sm">Sign Up</Button>
          </Link>
          <Link href="/signin" aria-label="Sign in">
            <Button size="sm" variant="outline" className="border-blue-400 text-blue-700 dark:text-blue-300 px-4 font-medium transition-all duration-150">Sign In</Button>
          </Link>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative w-full px-6 sm:px-10 pt-16 pb-20 md:pb-28 bg-white dark:bg-[#111827] overflow-x-hidden">
        {/* background gradient blob */}
        <div aria-hidden="true" className="absolute -z-10 top-[15%] left-1/2 -translate-x-1/2 w-[600px] h-[350px] blur-3xl bg-gradient-to-r from-blue-400/30 via-blue-200/10 to-blue-600/30 rounded-full opacity-70" />
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight" style={{fontFamily: 'Inter, Geist Mono, sans-serif'}}>Unify, Post, Analyze<br className="hidden md:inline-block"/> <span className="text-blue-600">Your Social Media Command Center</span></h1>
          <p className="mt-6 max-w-[90vw] sm:max-w-md xl:max-w-lg text-[1.1rem] sm:text-lg text-gray-700 dark:text-gray-200 font-medium" style={{fontFamily: 'Inter, Geist Mono, sans-serif'}}>TotalLink lets you seamlessly manage all your social media accounts in one place. Effortlessly schedule, post, and track analytics across platforms like Facebook, Instagram, Twitter, LinkedIn, and TikTok.</p>
          <Link href="/signup" aria-label="Start Free Trial" className="mt-8">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-10 py-5 text-lg rounded-xl shadow-lg font-bold transition-all duration-200 ease-in-out focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-800">
              Start Free Trial
            </Button>
          </Link>
          {/* Visual: device mockup illustration */}
          <div className="mt-12 w-full flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-blue-100 dark:border-blue-900 bg-gradient-to-br from-blue-100/60 to-blue-300/30 dark:from-[#223457]/70 dark:to-blue-900/10">
              {/* Minimal dashboard preview example */}
              <div className="absolute inset-0 flex flex-col px-7 py-6 gap-3 justify-center animate-fadeInUp">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-500/90 rounded-full flex items-center justify-center"><Send className="text-white w-4 h-4" /></span>
                  <span className="text-md font-bold text-gray-700 dark:text-blue-200 tracking-tight">Scheduled Post</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="bg-blue-200 text-blue-900 rounded px-2 py-[2px] text-xs font-medium">Instagram</span>
                  <span className="text-xs text-gray-500 font-mono">09:00 AM</span>
                </div>
                <div className="h-2 w-full rounded bg-gradient-to-r from-blue-400 via-blue-300 to-blue-500 animate-pulse" />
                <div className="flex mt-1 gap-2 flex-wrap">
                  <span className="bg-gray-200 dark:bg-blue-800 text-gray-800 dark:text-blue-100 rounded-full px-2 py-[2px] text-xs font-mono">#launch</span>
                  <span className="bg-gray-200 dark:bg-blue-800 text-gray-800 dark:text-blue-100 rounded-full px-2 py-[2px] text-xs font-mono">#socialmedia</span>
                </div>
                <div className="flex items-center justify-end gap-2 text-blue-500 mt-3">
                  <BarChart2 className="w-4 h-4" />
                  <span className="font-bold text-blue-700 dark:text-blue-100 text-xs">Analytics</span>
                </div>
              </div>
              {/* Border highlight accent */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-blue-400/15 pointer-events-none animate-fadeInOut" />
            </div>
          </div>
        </div>
      </section>

      {/* --- Social Proof --- */}
      <section
        className="w-full py-8 px-6 sm:px-10 bg-gradient-to-r from-white via-blue-100/30 to-white dark:from-[#111827] dark:via-blue-800/10 dark:to-[#111827] border-b border-gray-100 dark:border-blue-950"
        aria-label="Social proof"
      >
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-4 text-center">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-600">+14,000</span>
              <span className="text-gray-500 dark:text-gray-300 text-sm">Active users</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-600">120M</span>
              <span className="text-gray-500 dark:text-gray-300 text-sm">Posts scheduled</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-600">5</span>
              <span className="text-gray-500 dark:text-gray-300 text-sm">Platforms supported</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-blue-600"><BadgeCheck className="inline w-5 h-5 mb-1 text-blue-600 align-[-1px]" /></span>
              <span className="text-gray-500 dark:text-gray-300 text-sm">Trusted by pros</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- Features & Benefits --- */}
      <section className="w-full py-20 px-6 sm:px-10 bg-white dark:bg-[#121b2a]" aria-label="Features">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-6 text-center">
            Everything you need to rule your social campaigns
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full mt-8">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className="flex flex-col items-center bg-gradient-to-tr from-white via-blue-50/40 to-blue-100/10 dark:from-[#19223a] dark:to-[#0a1023] rounded-xl p-6 shadow-md hover:shadow-xl border border-blue-100 dark:border-blue-900 transition-shadow duration-200"
                tabIndex={0} aria-label={f.title}
              >
                <div className="mb-3">{f.icon}</div>
                <span className="font-semibold text-lg text-gray-800 dark:text-blue-200 mb-2 text-center">{f.title}</span>
                <span className="text-gray-600 dark:text-gray-300 text-sm text-center">{f.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- How it works (minimal) --- */}
      <section className="w-full py-12 px-6 sm:px-10 bg-blue-50/40 dark:bg-blue-900/10" aria-label="How TotalLink works">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center justify-center">
          <div className="flex-1 flex flex-col gap-3">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-blue-100 mb-2">How it works</h3>
            <ol className="list-decimal pl-5 text-gray-700 dark:text-gray-200">
              <li className="mb-1"><strong>Connect</strong> your social accounts securely</li>
              <li className="mb-1"><strong>Plan</strong> your posts in a unified calendar</li>
              <li className="mb-1"><strong>Publish</strong> everywhere with a single click</li>
              <li><strong>Track</strong> performance insights and repeat what works</li>
            </ol>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="rounded-xl border border-blue-100 dark:border-blue-800 bg-white/80 dark:bg-blue-950/50 shadow-lg p-6 flex flex-col gap-3 min-w-[230px] max-w-xs w-full animate-fadeInUp">
              <div className="flex gap-2 items-center justify-center">
                <Avatar>
                  <AvatarImage src="https://randomuser.me/api/portraits/men/91.jpg" alt="Friendly User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-gray-900 dark:text-gray-100 font-semibold text-sm">Jamie Doe</span>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">Content Creator</span>
                </div>
              </div>
              <div className="text-[.97rem] mt-2 text-gray-700 dark:text-gray-200">
                "TotalLink really makes running multiple accounts painless. Set it, forget it, grow!"
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="w-full py-16 px-6 sm:px-10 bg-white dark:bg-[#121b2a]" aria-label="User testimonials">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white text-center mb-10">What our users are saying</h3>
          <div className="flex flex-col md:flex-row gap-8 items-stretch justify-center">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex-1 bg-gradient-to-br from-white via-blue-100/30 to-white dark:from-blue-900/20 dark:to-[#182241] rounded-xl p-7 border border-blue-100 dark:border-blue-900 shadow-md hover:shadow-lg transition-shadow duration-200 flex flex-col gap-5"
              >
                <div className="flex gap-3 items-center">
                  <Avatar>
                    <AvatarImage src={t.avatar} alt={`Photo of ${t.name}`} />
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900 dark:text-blue-100 text-sm">{t.name}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">{t.handle}</span>
                  </div>
                </div>
                <div className="text-gray-700 dark:text-gray-200 text-base">“{t.quote}”</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className="w-full py-14 px-6 sm:px-10 bg-blue-50/40 dark:bg-blue-900/10" aria-label="Frequently asked questions">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-blue-100 mb-8 text-center">Frequently Asked Questions</h3>
          <div className="divide-y divide-blue-200 dark:divide-blue-900 rounded-xl bg-white/80 dark:bg-blue-950/50">
            {FAQS.map((faq, idx) => (
              <details key={faq.q} className="group py-5 px-7 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                <summary className="text-gray-800 dark:text-white font-semibold group-open:text-blue-700 dark:group-open:text-blue-300 text-base outline-none focus:underline focus:outline-none">{faq.q}</summary>
                <div className="mt-2 text-gray-600 dark:text-blue-100 text-[0.98rem]">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* --- Download App & CTA --- */}
      <section className="w-full py-12 px-6 sm:px-10 bg-white dark:bg-[#121b2a] border-t border-gray-100 dark:border-blue-950" aria-label="Get the app">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-5">
          <h4 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">Ready to unify your social workflow?</h4>
          <p className="text-lg text-gray-700 dark:text-blue-100 max-w-3xl">Start your free trial today or download the TotalLink mobile app for on-the-go scheduling and analytics.</p>
          <div className="flex gap-4 mt-4 flex-col sm:flex-row items-center justify-center">
            <Link href="/signup" aria-label="Start Free Trial">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-4 text-lg font-bold rounded-xl shadow-md transition-all">Start Free Trial</Button>
            </Link>
            <a href="#" aria-label="Download iOS app" className="block">
              <Button size="lg" variant="outline" className="border-blue-300 text-blue-700 px-8 py-4 text-lg rounded-xl flex gap-2 items-center">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M13.127 2.242c0 1.054-.845 1.91-1.89 1.91C11.237 2.997 12.083 2.242 13.127 2.242zM15.128 6.138c-.02.015-2.124 1.21-2.104 3.52.017 2.586 2.332 3.441 2.353 3.452-.018.054-.367 1.262-1.21 2.502-.727 1.066-1.484 2.135-2.678 2.135h-.028c-1.082 0-1.432-.686-2.682-.686-1.236 0-1.647.692-2.687.692h-.029c-1.152 0-1.887-1.075-2.61-2.137C3.236 13.003 2.218 10.302 2.2 7.999c0-2.057 1.314-3.208 2.613-3.208 1.02 0 1.716.695 2.643.695.89 0 1.53-.695 2.66-.695.97 0 1.987.526 2.612 1.447z"/></svg>
                Download for iOS
              </Button>
            </a>
            <a href="#" aria-label="Download Android app" className="block">
              <Button size="lg" variant="outline" className="border-blue-300 text-blue-700 px-8 py-4 text-lg rounded-xl flex gap-2 items-center">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M4.293 10.707a1 1 0 010-1.414l6-6A1 1 0 0112.414 4H17a1 1 0 011 1v10a1 1 0 01-1 1h-4.586a1 1 0 01-.707-.293l-6-6z"/></svg>
                Download for Android
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="w-full py-8 px-6 sm:px-10 bg-gradient-to-r from-white via-blue-100/40 to-white dark:from-[#111827] dark:via-blue-800/10 dark:to-[#111827] border-t border-gray-100 dark:border-blue-950/40 mt-auto">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-gray-500 dark:text-blue-200 text-sm">
          <span>&copy; {new Date().getFullYear()} TotalLink. All rights reserved.</span>
          <nav className="flex gap-4 items-center">
            <Link href="/privacy" className="hover:underline focus:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline focus:underline">Terms of Service</Link>
            <a href="mailto:support@totallink.com" className="hover:underline focus:underline">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

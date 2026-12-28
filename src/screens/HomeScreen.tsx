import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, MessageSquare, ShieldCheck, Users, Zap } from 'lucide-react';

const HomeScreen: React.FC = () => {
  return (
    <div className="relative min-h-full bg-zinc-950 bg-grid-subtle flex items-center overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[42rem] rounded-full bg-teal-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-medium text-teal-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
              </span>
              Real-Time Socket.IO • Built for Desktop & Mobile
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Late-night conversations,{' '}
              <span className="bg-gradient-to-r from-teal-300 via-teal-400 to-cyan-300 bg-clip-text text-transparent">
                fast & private.
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              NightOwl delivers instant 1-on-1 and group messaging with JWT-authenticated rooms,
              real-time delivery, and a lightweight interface tuned for both desktop and budget Android devices.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-zinc-950 font-semibold px-6 py-3 text-sm sm:text-base transition-all shadow-lg shadow-teal-500/20"
              >
                Start Chatting
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-zinc-900/80 hover:bg-zinc-800 hover:border-teal-400/50 text-zinc-100 font-medium px-6 py-3 text-sm sm:text-base transition-all"
              >
                Sign In to Account
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/60 px-3.5 py-2.5 text-left">
                <Zap size={16} className="text-teal-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Instant Sync</p>
                  <p className="text-[11px] text-zinc-400">Sub-second Socket.IO</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/60 px-3.5 py-2.5 text-left">
                <Users size={16} className="text-teal-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Group Rooms</p>
                  <p className="text-[11px] text-zinc-400">Admin & member controls</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/60 px-3.5 py-2.5 text-left">
                <ShieldCheck size={16} className="text-teal-400 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-zinc-200">JWT Secured</p>
                  <p className="text-[11px] text-zinc-400">Protected API routes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-white/10 bg-zinc-900/80 backdrop-blur-xl p-4 sm:p-5 shadow-2xl shadow-black/60">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                  <Lock size={11} className="text-teal-400" />
                  Encrypted Session
                </span>
              </div>

              <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-950/70 border border-white/5 p-4 mb-4">
                <img
                  src="/logo.png"
                  alt="NightOwl chat illustration"
                  className="w-40 sm:w-48 h-auto object-contain drop-shadow-[0_0_24px_rgba(45,212,191,0.22)]"
                />
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-end gap-2">
                  <div className="h-6 w-6 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-[10px] font-bold text-teal-300 flex-shrink-0">
                    A
                  </div>
                  <div className="rounded-2xl rounded-bl-sm bg-zinc-800 border border-white/5 px-3 py-2 text-zinc-200 max-w-[80%]">
                    Hey! Deploying the mobile chat layout now 🚀
                  </div>
                </div>
                <div className="flex items-end justify-end gap-2">
                  <div className="rounded-2xl rounded-br-sm bg-teal-600/90 px-3 py-2 text-white max-w-[80%] shadow-sm">
                    Looks super clean on Android too!
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare size={12} className="text-teal-400" />
                    WebSocket connected
                  </span>
                  <span className="text-teal-400 font-medium">Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;

"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Radio,
  Clock,
  Newspaper,
  Trophy,
  Briefcase,
  Music,
  Mic,
  ShieldCheck,
  Sparkles,
  MapPin,
  ArrowRight,
  Send,
} from "lucide-react";

// Replace with the actual Zeno.fm / Bold FM direct stream URL when ready
const STREAM_URL = "https://stream.zeno.fm/your-stream-id-here";

export default function HomePage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [streamStatus, setStreamStatus] = useState<"ready" | "connecting" | "live" | "demo">("ready");
  const [nextNewsLabel, setNextNewsLabel] = useState("");
  const [requestName, setRequestName] = useState("");
  const [requestTown, setRequestTown] = useState("");
  const [requestNote, setRequestNote] = useState("");
  const [requestSent, setRequestSent] = useState(false);

  // Calculate live countdown to the next :20 or :40 (20 to) local news bulletin
  useEffect(() => {
    const updateNewsCountdown = () => {
      const now = new Date();
      const mins = now.getMinutes();
      if (mins < 20) {
        setNextNewsLabel(`Next 20/20 Local Bulletin in ${20 - mins} min (:20 past)`);
      } else if (mins < 40) {
        setNextNewsLabel(`Next 20/20 Local Bulletin in ${40 - mins} min (20 to the hour)`);
      } else {
        setNextNewsLabel(`Next 20/20 Local Bulletin in ${60 - mins + 20} min (:20 past)`);
      }
    };
    updateNewsCountdown();
    const timer = setInterval(updateNewsCountdown, 30000);
    return () => clearInterval(timer);
  }, []);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      setStreamStatus("ready");
      return;
    }

    // If placeholder URL is still in place, show clean demo active state for tomorrow's pitch
    if (STREAM_URL.includes("your-stream-id-here")) {
      setIsPlaying(true);
      setStreamStatus("demo");
      return;
    }

    try {
      setStreamStatus("connecting");
      await audioRef.current.play();
      setIsPlaying(true);
      setStreamStatus("live");
    } catch {
      setIsPlaying(true);
      setStreamStatus("demo");
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestNote.trim()) return;
    setRequestSent(true);
    setTimeout(() => {
      setRequestName("");
      setRequestTown("");
      setRequestNote("");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#10233F] pb-28 selection:bg-amber-300 selection:text-[#10233F]">
      {/* Hidden HTML5 Audio Element */}
      <audio ref={audioRef} src={STREAM_URL} preload="none" />

      {/* Top Live Ticker Bar (Inspired by Ayrshire Radio's fast local news strip) */}
      <div className="bg-[#10233F] text-white text-xs sm:text-sm py-2 px-4 border-b border-amber-400/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-[#10233F] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-[11px]">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              20/20 Local News
            </span>
            <span className="text-amber-100 font-medium">{nextNewsLabel}</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-amber-200/90">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>100% Cork &amp; North Cork Focus • Zero Outside Filler • Ad-Free</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            {/* Logo Badge */}
            <div className="w-14 h-14 rounded-xl bg-[#FBF6E8] border border-amber-300/80 p-1 flex items-center justify-center shadow-sm overflow-hidden">
              <img
                src="/clockhouse-logo.png"
                alt="Clockhouse Gold Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="font-black text-xl sm:text-2xl tracking-tight text-[#10233F] leading-none">
                CLOCKHOUSE <span className="text-amber-500">GOLD</span>
              </div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-slate-500 mt-1">
                The Real Sound of Mallow &amp; Beyond
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-bold text-sm text-[#10233F]">
            <a href="#news-2020" className="hover:text-amber-600 transition-colors">
              20/20 News
            </a>
            <a href="#north-cork" className="hover:text-amber-600 transition-colors">
              North Cork Coverage
            </a>
            <a href="/programming" className="hover:text-amber-600 transition-colors">
  Programming
</a>
            <a href="#our-difference" className="hover:text-amber-600 transition-colors">
              Why Ad-Free
            </a>
            <a href="#requests" className="hover:text-amber-600 transition-colors">
              Requests &amp; Shoutouts
            </a>
          </nav>

          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#10233F] font-extrabold text-sm px-5 py-3 rounded-full shadow-md shadow-amber-500/25 transition-all active:scale-95 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause Stream</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Listen Now</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Bright, High-Energy Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 border-b-4 border-[#10233F]">
        {/* Subtle decorative broadcast rings */}
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full border-[24px] border-white/20 pointer-events-none" />
        <div className="absolute -left-20 -bottom-28 w-80 h-80 rounded-full border-[20px] border-[#10233F]/10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#10233F] text-amber-300 font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Broadcasting Online • Mallow &amp; North Cork</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#10233F] tracking-tight leading-[1.08]">
                Real Radio.{" "}
                <span className="bg-white px-2.5 py-0.5 rounded-lg inline-block shadow-sm">
                  Zero Ads.
                </span>{" "}
                All Cork.
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[#10233F]/90 max-w-2xl leading-relaxed">
                Not another automated jukebox. Clockhouse Gold is built on the ground in Mallow—bringing you real voices from local business, sport, arts, and entertainment, backed by{" "}
                <strong className="font-extrabold underline decoration-[#10233F] decoration-2">
                  20/20 local news every hour
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={togglePlay}
                  className="inline-flex items-center gap-3 bg-[#10233F] hover:bg-[#19345c] text-white font-extrabold text-base px-7 py-4 rounded-full shadow-xl shadow-[#10233F]/25 transition-all active:scale-95 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-amber-400 text-[#10233F] flex items-center justify-center">
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </span>
                  <span>{isPlaying ? "Live Stream Playing" : "Listen Live Now"}</span>
                </button>

                <a
                  href="#requests"
                  className="inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#10233F] font-extrabold text-base px-6 py-4 rounded-full shadow-md transition-all"
                >
                  <Mic className="w-4 h-4 text-amber-600" />
                  <span>Send a Request</span>
                </a>
              </div>

              {/* Quick Trust / Launch Callout */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-bold text-[#10233F]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Never takes commercial ads
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> News at :20 &amp; :40 past every hour
                </span>
                <span className="flex items-center gap-1.5">
                </span>
              </div>
            </div>

            {/* Right Visual Card with Logo & Live Station Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FAF5E6] rounded-3xl p-6 sm:p-8 border-4 border-[#10233F] shadow-2xl text-center space-y-5">
                <div className="max-w-[290px] mx-auto">
                  <img
                    src="/clockhouse-logo.png"
                    alt="Clockhouse Gold Mallow Emblem"
                    className="w-full h-auto rounded-2xl"
                  />
                </div>

                <div className="bg-white rounded-2xl p-4 border border-amber-300/80 text-left flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                        On Air Now
                      </span>
                    </div>
                    <p className="font-black text-[#10233F] text-base mt-0.5">
                      Mallow &amp; North Cork Live Feed
                    </p>
                    <p className="text-xs text-slate-600 font-medium">
                      Music, Local Voices &amp; 20/20 Cork Bulletins
                    </p>
                  </div>
                  <button
                    onClick={togglePlay}
                    aria-label="Toggle live radio"
                    className="w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-500 text-[#10233F] flex items-center justify-center shrink-0 shadow-md transition-transform active:scale-95 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5 fill-current" />
                    ) : (
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 20/20 Local News Feature Banner */}
      <section id="news-2020" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl border-2 border-amber-300 shadow-lg p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-900 font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
                <Newspaper className="w-4 h-4 text-amber-600" />
                <span>Our Signature Format</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#10233F]">
                20/20 Local News — Every Single Hour
              </h2>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
                We have zero interest in syndicating national or international filler. Twice every hour—at{" "}
                <strong className="text-[#10233F]">20 past</strong> and{" "}
                <strong className="text-[#10233F]">20 to the hour</strong>—we bring you what is actually happening in Mallow and across North Cork.
              </p>
            </div>

            {/* Visual Clock Pills */}
            <div className="grid grid-cols-2 gap-4 shrink-0">
              <div className="bg-[#10233F] text-white rounded-2xl p-5 text-center border-2 border-amber-400">
                <div className="text-3xl sm:text-4xl font-black text-amber-400">:20</div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-100 mt-1">
                  20 Past The Hour
                </div>
                <div className="text-xs text-slate-300 mt-2">Mallow &amp; Cork Headlines</div>
              </div>
              <div className="bg-[#10233F] text-white rounded-2xl p-5 text-center border-2 border-amber-400">
                <div className="text-3xl sm:text-4xl font-black text-amber-400">:40</div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-100 mt-1">
                  20 To The Hour
                </div>
                <div className="text-xs text-slate-300 mt-2">Sport, Traffic &amp; Events</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four North Cork Pillars */}
      <section id="north-cork" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
            On The Ground Across The Region
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#10233F]">
            Four Pillars of North Cork Life
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Out in the community speaking directly to the people driving Mallow and North Cork forward.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Local Business",
              desc: "Independent shops, founders, farmers, and employers across Mallow and North Cork—real stories, never paid ad reads.",
              icon: Briefcase,
              accent: "bg-amber-400 text-[#10233F]",
            },
            {
              title: "Local Sport",
              desc: "Club GAA, rugby, soccer, athletics, and grassroots fixtures—on the sideline from Mallow to every parish in North Cork.",
              icon: Trophy,
              accent: "bg-[#10233F] text-amber-400",
            },
            {
              title: "Arts & Culture",
              desc: "Theatre groups, local authors, musicians, heritage projects, and community festivals keeping Cork's creative pulse alive.",
              icon: Music,
              accent: "bg-amber-400 text-[#10233F]",
            },
            {
              title: "Entertainment & Events",
              desc: "Live gigs, town festivals, charity nights, and what's on this weekend—covering every major event across the region.",
              icon: Sparkles,
              accent: "bg-[#10233F] text-amber-400",
            },
          ].map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-6 border border-amber-200 shadow-sm hover:shadow-md hover:border-amber-400 transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl ${pillar.accent} flex items-center justify-center mb-5 shadow-sm`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-[#10233F] mb-2">{pillar.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{pillar.desc}</p>
                </div>
                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  <span>North Cork Focus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why We Are Different (Ad-Free Manifesto + Bold FM Roadmap) */}
      <section
        id="our-difference"
        className="bg-[#10233F] text-white py-16 border-y-4 border-amber-400"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 space-y-3">
              <span className="inline-block bg-amber-400 text-[#10233F] text-xs font-black uppercase px-3 py-1 rounded-full">
                100% Commercial-Free
              </span>
              <h3 className="text-2xl font-black">We Will Never Take Advertising</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                No repetitive ad breaks interrupting the music or conversation. We are building an independent, community-backed funding model with a multi-year commitment to get North Cork radio right.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 space-y-3">
              <span className="inline-block bg-amber-400 text-[#10233F] text-xs font-black uppercase px-3 py-1 rounded-full">
                Not A Jukebox
              </span>
              <h3 className="text-2xl font-black">Human Radio, Not Autopilot</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Great music paired with real local presenters, live interviews, and genuine community connection—never a lifeless playlist running on loop.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 space-y-3">
              <span className="inline-block bg-amber-400 text-[#10233F] text-xs font-black uppercase px-3 py-1 rounded-full">
                Evolution Roadmap
              </span>
              <h3 className="text-2xl font-black">From Mallow Clockhouse Gold</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Currently streaming in the cloud via _________________, rolling out post-Christmas as Clockhouse Gold with music and local programming tailored specifically for Cork audiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Listener Request & Local Tip-Off Box */}
      <section id="requests" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-amber-100 via-amber-50 to-white rounded-3xl border-2 border-amber-400 p-8 sm:p-10 shadow-lg">
          <div className="max-w-xl mb-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Get Involved
            </span>
            <h2 className="text-3xl font-black text-[#10233F] mt-1">
              Request a Song or Send Local News
            </h2>
            <p className="text-slate-700 text-sm sm:text-base mt-2">
              Got a track you want played across Mallow, a local match result, or a North Cork event we should cover? Send it straight to the studio.
            </p>
          </div>

          {requestSent ? (
            <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-6 text-emerald-950 space-y-2">
              <p className="font-black text-lg">Sent to the Clockhouse Gold Studio!</p>
              <p className="text-sm">
                Thanks for getting in touch. Keep listening for your shoutout or local update.
              </p>
              <button
                onClick={() => setRequestSent(false)}
                className="mt-2 inline-block text-xs font-extrabold uppercase tracking-wider underline cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={requestName}
                  onChange={(e) => setRequestName(e.target.value)}
                  className="w-full rounded-xl bg-white border border-amber-300 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <input
                  type="text"
                  placeholder="Town / Parish (e.g. Mallow, Buttevant, Kanturk)"
                  value={requestTown}
                  onChange={(e) => setRequestTown(e.target.value)}
                  className="w-full rounded-xl bg-white border border-amber-300 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder="Song request, shoutout, or North Cork news/event tip..."
                value={requestNote}
                onChange={(e) => setRequestNote(e.target.value)}
                className="w-full rounded-xl bg-white border border-amber-300 px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#10233F] hover:bg-[#19345c] text-white font-extrabold text-sm px-6 py-3.5 rounded-full shadow-md transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>Send to Studio</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-amber-200 py-8 px-4 text-center text-sm text-slate-600">
        <p className="font-black text-[#10233F]">
          CLOCKHOUSE GOLD — The Real Sound of Mallow &amp; Beyond
        </p>
        <p className="text-xs mt-1">
          Online Local Radio for Mallow &amp; North Cork • Ad-Free • 20/20 Local News Every Hour
        </p>
      </footer>

      {/* Persistent Bottom Audio Player Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 bg-[#10233F] text-white border-t-2 border-amber-400 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause Clockhouse Gold" : "Play Clockhouse Gold"}
              className="w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 text-[#10233F] flex items-center justify-center shrink-0 shadow-lg transition-transform active:scale-95 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isPlaying ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                  }`}
                />
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  {streamStatus === "live"
                    ? "Live Stream Active"
                    : streamStatus === "connecting"
                    ? "Connecting to Stream..."
                    : streamStatus === "demo"
                    ? "Player Ready (Add Zeno Stream URL)"
                    : "Click Play To Listen Live"}
                </span>
              </div>
              <p className="font-black text-sm sm:text-base truncate">
                Clockhouse Gold — Mallow &amp; North Cork Live
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-amber-200 bg-white/5 px-3.5 py-2 rounded-full border border-white/10">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{nextNewsLabel}</span>
          </div>

          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-300 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
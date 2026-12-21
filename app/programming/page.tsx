"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Clock,
  Newspaper,
  Music,
  Mic,
  Sparkles,
  MapPin,
  Radio,
  Sun,
  Moon,
  ArrowLeft,
  Disc3,
} from "lucide-react";

// Keep in sync with your homepage stream URL
const STREAM_URL = "https://stream.zeno.fm/your-stream-id-here";

type ShowBlock = {
  id: string;
  timeLabel: string;
  startHour: number;
  endHour: number; // exclusive (24 = midnight)
  title: string;
  subtitle: string;
  description: string;
  category: "decade" | "daytime" | "live" | "overnight";
  period: "morning" | "daytime" | "evening" | "night";
  bulletins: string;
};

const DAILY_SCHEDULE: ShowBlock[] = [
  {
    id: "overnight",
    timeLabel: "12:00 AM – 6:00 AM",
    startHour: 0,
    endHour: 6,
    title: "Clockhouse Gold Through The Night",
    subtitle: "Continuous Gold & Nighttime Entertainment",
    description:
      "Uninterrupted classic hits through the early hours for shift workers and night owls across Mallow & North Cork, with zero commercial ad breaks.",
    category: "overnight",
    period: "night",
    bulletins: "20/20 Entertainment at :20 & :40",
  },
  {
    id: "60s-am",
    timeLabel: "6:00 AM – 7:00 AM",
    startHour: 6,
    endHour: 7,
    title: "60s at 6",
    subtitle: "Morning Edition",
    description:
      "Wake up with a full hour of the biggest anthems from the swinging 1960s—classic rock 'n' roll, Motown, and timeless singalongs.",
    category: "decade",
    period: "morning",
    bulletins: "20/20 Local News at 6:20 & 6:40",
  },
  {
    id: "70s-am",
    timeLabel: "7:00 AM – 8:00 AM",
    startHour: 7,
    endHour: 8,
    title: "70s at 7",
    subtitle: "Morning Edition",
    description:
      "Sixty minutes of pure 1970s gold—disco, classic rock, soul, and feel-good favourites to soundtrack the breakfast run.",
    category: "decade",
    period: "morning",
    bulletins: "20/20 Local News at 7:20 & 7:40",
  },
  {
    id: "80s-am",
    timeLabel: "8:00 AM – 9:00 AM",
    startHour: 8,
    endHour: 9,
    title: "80s at 8",
    subtitle: "Morning Edition",
    description:
      "Big synths, power ballads, and electric pop from the 1980s to take you straight through the morning commute in North Cork.",
    category: "decade",
    period: "morning",
    bulletins: "20/20 Local News at 8:20 & 8:40",
  },
  {
    id: "clockhouse-club",
    timeLabel: "9:00 AM – 5:00 PM",
    startHour: 9,
    endHour: 17,
    title: "The Clockhouse Club",
    subtitle: "Daily • 9 to 5",
    description:
      "The heart of our daytime schedule. Great music mixed with real local voices from Mallow and North Cork business, sport, arts, and community life—never a lifeless jukebox.",
    category: "daytime",
    period: "daytime",
    bulletins: "20/20 Local News every :20 & :40",
  },
  {
    id: "drive-warm-up",
    timeLabel: "5:00 PM – 6:00 PM",
    startHour: 17,
    endHour: 18,
    title: "Early Evening Gold",
    subtitle: "Heading Home Across Cork",
    description:
      "An upbeat bridge from the 9-to-5 workday into our evening decade triple-header, packed with Cork headlines and drive-time classics.",
    category: "daytime",
    period: "evening",
    bulletins: "20/20 Local News at 5:20 & 5:40",
  },
  {
    id: "60s-pm",
    timeLabel: "6:00 PM – 7:00 PM",
    startHour: 18,
    endHour: 19,
    title: "60s at 6",
    subtitle: "Evening Edition",
    description:
      "A second daily helping of 1960s classics to kick off your evening—golden harmonies, guitar riffs, and unforgettable melodies.",
    category: "decade",
    period: "evening",
    bulletins: "20/20 Local News at 6:20 & 6:40",
  },
  {
    id: "70s-pm",
    timeLabel: "7:00 PM – 8:00 PM",
    startHour: 19,
    endHour: 20,
    title: "70s at 7",
    subtitle: "Evening Edition",
    description:
      "Turn up the volume for the greatest floor-fillers, rock legends, and soul staples of the 1970s.",
    category: "decade",
    period: "evening",
    bulletins: "20/20 Local News at 7:20 & 7:40",
  },
  {
    id: "80s-pm",
    timeLabel: "8:00 PM – 9:00 PM",
    startHour: 20,
    endHour: 21,
    title: "80s at 8",
    subtitle: "Evening Edition",
    description:
      "An hour of wall-to-wall 80s nostalgia warming you up nicely for our flagship late-night broadcast.",
    category: "decade",
    period: "evening",
    bulletins: "20/20 Entertainment at 8:20 & 8:40",
  },
  {
    id: "the-pulpit",
    timeLabel: "9:00 PM – 12:00 AM",
    startHour: 21,
    endHour: 24,
    title: "Live from The Pulpit",
    subtitle: "Nightly Flagship Show • 9 to Midnight",
    description:
      "Three hours of live radio energy straight from The Pulpit—unfiltered music picks, late-night chat, listener requests, and North Cork shoutouts right through to midnight.",
    category: "live",
    period: "night",
    bulletins: "20/20 Entertainment at :20 & :40",
  },
];

export default function ProgrammingPage() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [streamStatus, setStreamStatus] = useState<"ready" | "connecting" | "live" | "demo">("ready");
  const [currentHour, setCurrentHour] = useState<number>(new Date().getHours());
  const [nextNewsLabel, setNextNewsLabel] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "decade" | "daytime" | "live">("all");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hour = now.getHours();
      const mins = now.getMinutes();
      setCurrentHour(hour);

      const isNight = hour >= 20 || hour < 6;
      const bulletinType = isNight ? "20/20 Entertainment" : "20/20 Local News";

      if (mins < 20) {
        setNextNewsLabel(`Next ${bulletinType} in ${20 - mins} min (:20 past)`);
      } else if (mins < 40) {
        setNextNewsLabel(`Next ${bulletinType} in ${40 - mins} min (20 to the hour)`);
      } else {
        setNextNewsLabel(`Next ${bulletinType} in ${60 - mins + 20} min (:20 past)`);
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 30000);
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

  const activeShow = DAILY_SCHEDULE.find(
    (s) => currentHour >= s.startHour && currentHour < s.endHour
  );

  const filteredSchedule =
    activeFilter === "all"
      ? DAILY_SCHEDULE
      : DAILY_SCHEDULE.filter((show) => show.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#10233F] pb-28 selection:bg-amber-300 selection:text-[#10233F]">
      <audio ref={audioRef} src={STREAM_URL} preload="none" />

      {/* Top Live Ticker Bar */}
      <div className="bg-[#10233F] text-white text-xs sm:text-sm py-2 px-4 border-b border-amber-400/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-amber-400 text-[#10233F] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-[11px]">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              20/20 Schedule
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
          <Link href="/" className="flex items-center gap-3 group">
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
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-bold text-sm text-[#10233F]">
            <Link href="/" className="hover:text-amber-600 transition-colors">
              Home
            </Link>
            <Link href="/programming" className="text-amber-600 border-b-2 border-amber-500 pb-0.5">
              Programming
            </Link>
            <Link href="/#news-2020" className="hover:text-amber-600 transition-colors">
              20/20 News
            </Link>
            <Link href="/#requests" className="hover:text-amber-600 transition-colors">
              Requests
            </Link>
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

      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 border-b-4 border-[#10233F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#10233F]/80 hover:text-[#10233F]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
              <h1 className="text-4xl sm:text-5xl font-black text-[#10233F] tracking-tight leading-tight">
                Daily Programming{" "}
                <span className="bg-white px-2.5 py-0.5 rounded-lg inline-block shadow-sm">
                  Lineup
                </span>
              </h1>
              <p className="text-lg font-medium text-[#10233F]/90 leading-relaxed">
                From our signature decade triple-header twice a day, to{" "}
                <strong>The Clockhouse Club (9–5)</strong> and{" "}
                <strong>Live from The Pulpit (9–Midnight)</strong>—all backed by 20/20 local news and nighttime entertainment bulletins.
              </p>
            </div>

            {/* Live "On Air Now" Card */}
            {activeShow && (
              <div className="bg-[#10233F] text-white rounded-3xl p-6 border-2 border-white shadow-xl lg:w-[360px] shrink-0 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    On Air Now
                  </span>
                  <span className="text-xs font-bold text-amber-300">{activeShow.timeLabel}</span>
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">{activeShow.title}</h2>
                  <p className="text-sm text-amber-200 font-semibold">{activeShow.subtitle}</p>
                </div>
                <p className="text-xs text-slate-300">{activeShow.bulletins}</p>
                <button
                  onClick={togglePlay}
                  className="w-full inline-flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#10233F] font-extrabold text-sm py-3 rounded-full transition-all cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Listening Live</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Tune In Live</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Signature Decades Strip (60s at 6, 70s at 7, 80s at 8) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "60s at 6",
              times: "6:00 AM & 6:00 PM Daily",
              desc: "Classic rock 'n' roll, Motown, and timeless 1960s anthems.",
              badge: "1960s",
            },
            {
              title: "70s at 7",
              times: "7:00 AM & 7:00 PM Daily",
              desc: "Disco, classic rock, soul, and golden 1970s favourites.",
              badge: "1970s",
            },
            {
              title: "80s at 8",
              times: "8:00 AM & 8:00 PM Daily",
              desc: "Big synths, power ballads, and electric 1980s pop.",
              badge: "1980s",
            },
          ].map((decade) => (
            <div
              key={decade.title}
              className="bg-[#FAF5E6] rounded-2xl p-6 border-2 border-[#10233F] shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block bg-[#10233F] text-amber-400 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full mb-2">
                    {decade.badge}
                  </span>
                  <h3 className="text-2xl font-black text-[#10233F]">{decade.title}</h3>
                </div>
                <div className="w-11 h-11 rounded-full bg-amber-400 text-[#10233F] flex items-center justify-center shrink-0">
                  <Disc3 className="w-6 h-6" />
                </div>
              </div>
              <p className="text-sm text-slate-700 mt-3">{decade.desc}</p>
              <div className="mt-4 pt-3 border-t border-amber-300/70 flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
                <Clock className="w-3.5 h-3.5" />
                <span>{decade.times}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Tabs + Full Daily Schedule */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black text-[#10233F]">Full Daily Schedule</h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Every day across Mallow &amp; North Cork • 100% Ad-Free
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Shows" },
              { id: "decade", label: "Decade Hours" },
              { id: "daytime", label: "Clockhouse Club" },
              { id: "live", label: "Live from The Pulpit" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as typeof activeFilter)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  activeFilter === tab.id
                    ? "bg-[#10233F] text-amber-400 shadow-sm"
                    : "bg-white text-[#10233F] border border-amber-300 hover:bg-amber-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredSchedule.map((show) => {
            const isNow = currentHour >= show.startHour && currentHour < show.endHour;
            return (
              <div
                key={show.id}
                className={`rounded-2xl p-6 border-2 transition-all flex flex-col md:flex-row md:items-center justify-between gap-5 ${
                  isNow
                    ? "bg-[#10233F] text-white border-amber-400 shadow-xl"
                    : show.category === "live"
                    ? "bg-gradient-to-r from-amber-100 to-white text-[#10233F] border-amber-400 shadow-sm"
                    : "bg-white text-[#10233F] border-amber-200 hover:border-amber-400 shadow-sm"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  {/* Time Pill */}
                  <div
                    className={`sm:w-48 shrink-0 rounded-xl p-3.5 text-center border ${
                      isNow
                        ? "bg-amber-400 text-[#10233F] border-amber-300"
                        : "bg-[#FAF5E6] text-[#10233F] border-amber-300/80"
                    }`}
                  >
                    <div className="text-sm font-black tracking-tight">{show.timeLabel}</div>
                    <div className="text-[11px] font-bold uppercase tracking-wider opacity-80 mt-0.5">
                      Daily
                    </div>
                  </div>

                  {/* Show Details */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {isNow && (
                        <span className="inline-flex items-center gap-1.5 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          On Air Now
                        </span>
                      )}
                      {show.category === "live" && (
                        <span className="inline-flex items-center gap-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                          <Mic className="w-3 h-3" />
                          Live Broadcast
                        </span>
                      )}
                      <span
                        className={`text-xs font-extrabold uppercase tracking-wider ${
                          isNow ? "text-amber-300" : "text-amber-700"
                        }`}
                      >
                        {show.subtitle}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black">{show.title}</h3>
                    <p
                      className={`text-sm leading-relaxed max-w-2xl ${
                        isNow ? "text-slate-200" : "text-slate-600"
                      }`}
                    >
                      {show.description}
                    </p>
                  </div>
                </div>

                {/* Bulletin Tag */}
                <div className="md:text-right shrink-0 space-y-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border ${
                      isNow
                        ? "bg-white/10 text-amber-200 border-white/20"
                        : "bg-amber-50 text-[#10233F] border-amber-300"
                    }`}
                  >
                    <Newspaper className="w-3.5 h-3.5 text-amber-500" />
                    <span>{show.bulletins}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Daytime 20/20 News vs Nighttime 20/20 Entertainment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border-2 border-amber-300 shadow-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-[#10233F] flex items-center justify-center">
                <Sun className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                  Daytime Bulletins • Every :20 &amp; :40
                </span>
                <h3 className="text-2xl font-black text-[#10233F]">Daily 20/20 Local News</h3>
              </div>
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Twice every hour throughout the day—at <strong>20 past</strong> and{" "}
              <strong>20 to the hour</strong>—we bring you Mallow and North Cork headlines, local sport, traffic, and community updates. Zero national filler.
            </p>
          </div>

          <div className="bg-[#10233F] text-white rounded-3xl p-8 border-2 border-amber-400 shadow-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-[#10233F] flex items-center justify-center">
                <Moon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  Nighttime Bulletins • Every :20 &amp; :40
                </span>
                <h3 className="text-2xl font-black text-white">Nighttime 20/20 Entertainment</h3>
              </div>
            </div>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              When evening rolls in, our 20/20 updates switch to <strong>20/20 Entertainment</strong>—bringing you gigs, arts, music stories, what&apos;s on around North Cork, and showbiz buzz right through <em>Live from The Pulpit</em> and overnight.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-amber-200 py-8 px-4 text-center text-sm text-slate-600">
        <p className="font-black text-[#10233F]">
          CLOCKHOUSE GOLD — The Real Sound of Mallow &amp; Beyond
        </p>
        <p className="text-xs mt-1">
          Online Local Radio for Mallow &amp; North Cork • Ad-Free • 20/20 News &amp; Entertainment Every Hour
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
                {activeShow ? activeShow.title : "Clockhouse Gold"} — Mallow &amp; North Cork Live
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
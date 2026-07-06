"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, ArrowRight, X } from "lucide-react";

const stats = [
  { number: "340+", label: "Clients Transformed" },
  { number: "8yr", label: "As a Certified Coach" },
  { number: "94%", label: "Reach Their Goal" },
  { number: "12wk", label: "Average Program Length" },
];

const programs = [
  {
    tag: "Most Popular",
    title: "Strength & Muscle",
    description: "Progressive overload training designed to add lean mass and functional strength. 4 sessions/week, full programming included.",
    duration: "12 weeks",
    sessions: "4× / week",
    price: "€349",
    img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900&q=85",
  },
  {
    tag: "Fat Loss",
    title: "Cut & Condition",
    description: "High-intensity interval training combined with metabolic conditioning. Burn fat, keep muscle, feel powerful.",
    duration: "8 weeks",
    sessions: "5× / week",
    price: "€279",
    img: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=900&q=85",
  },
  {
    tag: "Beginner Friendly",
    title: "Foundation",
    description: "Start right. Master form, build habits, and lay the groundwork for a lifetime of fitness. Zero intimidation.",
    duration: "6 weeks",
    sessions: "3× / week",
    price: "€199",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=85",
  },
];

const results = [
  { name: "Marco", change: "−18 kg", time: "12 weeks", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Lisa", change: "+8 kg muscle", time: "16 weeks", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80" },
  { name: "Tom", change: "First marathon", time: "20 weeks", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
];

const marqueeItems = ["STRENGTH", "CONSISTENCY", "RESULTS", "NO EXCUSES", "YOUR BEST SELF", "SHOW UP", "OUTWORK EVERYONE"];

const LIME = "#C8FF00";

export default function FitnessDemo() {
  const [bookOpen, setBookOpen] = useState(false);
  const [bookDone, setBookDone] = useState(false);
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [bookPhone, setBookPhone] = useState("");
  const [bookProgram, setBookProgram] = useState("Strength & Muscle");
  const [bookDate, setBookDate] = useState("");

  function openBook() { setBookDone(false); setBookOpen(true); }
  function submitBook() { setBookDone(true); }

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Inter', -apple-system, sans-serif" }}>

      {/* Nav */}
      <nav className="fixed top-0 w-full bg-black backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <div className="w-7 h-7 rounded flex items-center justify-center" style={{ backgroundColor: LIME }}>
              <span className="text-black text-xs font-black">MF</span>
            </div>
            <span className="font-black text-white tracking-tight text-lg">MAXFIT</span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-gray-400 tracking-widest uppercase">
            <a href="#programs" className="hover:text-white transition-colors">Programs</a>
            <a href="#coach" className="hover:text-white transition-colors">Coach</a>
            <a href="#results" className="hover:text-white transition-colors">Results</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <Button
            onClick={openBook}
            className="text-black font-bold text-xs px-6 h-9 tracking-wide uppercase"
            style={{ backgroundColor: LIME }}
          >
            Start Now
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-end pb-20">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=90"
          alt="MaxFit gym"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: LIME }}>
            Personal Training · Vienna, Austria
          </p>
          <h1 className="text-7xl lg:text-[9rem] font-black leading-[0.9] tracking-tighter uppercase mb-8">
            Build the
            <br />
            <span className="italic" style={{ color: LIME }}>body</span>
            <br />
            you earn.
          </h1>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Button
              onClick={openBook}
              size="lg"
              className="text-black font-bold h-14 px-10 text-base tracking-wide uppercase"
              style={{ backgroundColor: LIME }}
            >
              Book Free Session
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              First consultation is free. No commitment. Just show up and we'll take it from there.
            </p>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-5 border-y border-white/10 overflow-hidden bg-black">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-sm font-black tracking-widest uppercase flex items-center gap-12">
              {item}
              <span style={{ color: LIME }} className="text-lg">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="py-20 px-6 bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-white/10">
          {stats.map((s, i) => (
            <div key={i} className="px-8 py-6 text-center">
              <div className="text-5xl lg:text-6xl font-black tracking-tighter mb-2" style={{ color: LIME }}>{s.number}</div>
              <div className="text-xs text-gray-500 font-semibold tracking-widest uppercase">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: LIME }}>Training Programs</p>
            <h2 className="text-5xl font-black uppercase tracking-tight">Pick your<br />program.</h2>
          </div>
          <div className="space-y-4">
            {programs.map((p, i) => (
              <div key={i} className="group grid lg:grid-cols-3 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden rounded-none">
                <div className="relative h-52 lg:h-auto">
                  <Image src={p.img} alt={p.title} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold px-3 py-1 uppercase tracking-wider text-black" style={{ backgroundColor: LIME }}>
                      {p.tag}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:col-span-2 flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-black uppercase tracking-tight mb-3">{p.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-6 max-w-lg">{p.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex gap-6 text-sm">
                      <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Duration</div>
                        <div className="font-bold text-white">{p.duration}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Frequency</div>
                        <div className="font-bold text-white">{p.sessions}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Investment</div>
                        <div className="font-black text-xl" style={{ color: LIME }}>{p.price}</div>
                      </div>
                    </div>
                    <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:gap-4 transition-all" style={{ color: LIME }}>
                      Get started <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coach */}
      <section id="coach" className="grid lg:grid-cols-2 min-h-[600px]">
        <div className="relative min-h-72">
          <Image
            src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=900&q=85"
            alt="Max Fischer — Head Coach"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center p-12 lg:p-16 bg-white/5">
          <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: LIME }}>Head Coach</p>
          <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight mb-6 leading-tight">
            Max Fischer
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
            NSCA-certified strength coach. Former national-level athlete. I've spent 8 years refining a system that gets real people — with real jobs and real lives — into the best shape of their lives.
          </p>
          <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
            No cookie-cutter plans. No empty hype. Just programming that works, accountability that keeps you on track, and coaching that adapts as you do.
          </p>
          <div className="flex gap-4 text-xs font-bold tracking-widest uppercase text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: LIME }}>Client Results</p>
            <h2 className="text-5xl font-black uppercase tracking-tight">Real people.<br />Real numbers.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {results.map((r, i) => (
              <div key={i} className="relative h-80 overflow-hidden group">
                <Image src={r.img} alt={r.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <div className="text-3xl font-black mb-1" style={{ color: LIME }}>{r.change}</div>
                  <div className="text-white font-bold">{r.name}</div>
                  <div className="text-gray-400 text-sm">{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6" style={{ backgroundColor: LIME }}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-6xl lg:text-7xl font-black uppercase tracking-tighter text-black leading-tight mb-6">
            Stop waiting.<br />Start training.
          </h2>
          <p className="text-black/60 text-lg mb-10 max-w-lg mx-auto">
            Book your free 30-minute strategy call. We'll map out exactly what you need and whether we're the right fit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={openBook} size="lg" className="bg-black text-white hover:bg-gray-900 font-bold h-14 px-10 text-base uppercase tracking-wide">
              Book Free Call
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="ghost" className="text-black hover:bg-black/10 font-bold h-14 px-8 text-base">
              <Phone className="mr-2 w-5 h-5" />
              +43 1 234 567 89
            </Button>
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <section id="contact" className="py-16 px-6 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded flex items-center justify-center" style={{ backgroundColor: LIME }}>
                <span className="text-black text-xs font-black">MF</span>
              </div>
              <span className="font-black text-white tracking-tight">MAXFIT</span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Personal training for people who are serious about change. Based in Vienna, training worldwide online.
            </p>
          </div>
          {[
            { icon: <MapPin className="w-4 h-4" />, title: "Studio", lines: ["Mariahilfer Str. 88", "1060 Vienna, Austria"] },
            { icon: <Clock className="w-4 h-4" />, title: "Hours", lines: ["Mon–Fri: 6:00 – 21:00", "Sat: 8:00 – 16:00"] },
            { icon: <Mail className="w-4 h-4" />, title: "Contact", lines: ["+43 1 234 567 89", "coach@maxfit.at"] },
          ].map((item, i) => (
            <div key={i}>
              <div className="flex items-center gap-2 mb-2 text-white">
                {item.icon}
                <span className="font-bold text-sm">{item.title}</span>
              </div>
              {item.lines.map((line, j) => (
                <p key={j} className="text-gray-500 text-sm">{line}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-black text-gray-700 py-6 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
          <span>© 2026 MaxFit Personal Training. All rights reserved.</span>
          <span>Demo site — <a href="/" className="text-gray-500 hover:text-white transition-colors">built by Vladimir Rusacov</a></span>
        </div>
      </footer>

      {bookOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl">
            {bookDone ? (
              <div className="text-center py-4">
                <div className="text-5xl mb-4" style={{ color: LIME }}>✓</div>
                <h3 className="text-2xl font-black uppercase text-black mb-2">Session booked!</h3>
                <p className="text-gray-500 text-sm mb-6">Max will reach out within 24 hours to confirm your free strategy call.</p>
                <button onClick={() => setBookOpen(false)} className="w-full h-11 rounded-xl font-bold text-sm text-black uppercase" style={{ backgroundColor: LIME }}>Done</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black uppercase text-black">Book Free Session</h3>
                  <button onClick={() => setBookOpen(false)} className="text-gray-400 hover:text-black"><X className="w-5 h-5" /></button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-1.5 text-gray-500">Full name</label>
                    <input value={bookName} onChange={e => setBookName(e.target.value)} placeholder="Your name" className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none text-black placeholder-gray-300" />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-1.5 text-gray-500">Email</label>
                    <input type="email" value={bookEmail} onChange={e => setBookEmail(e.target.value)} placeholder="your@email.com" className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none text-black placeholder-gray-300" />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-1.5 text-gray-500">Phone</label>
                    <input value={bookPhone} onChange={e => setBookPhone(e.target.value)} placeholder="+43 ..." className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none text-black placeholder-gray-300" />
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-1.5 text-gray-500">Interested program</label>
                    <select value={bookProgram} onChange={e => setBookProgram(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none text-black">
                      <option>Strength &amp; Muscle</option>
                      <option>Cut &amp; Condition</option>
                      <option>Foundation</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold uppercase tracking-widest block mb-1.5 text-gray-500">Preferred start date</label>
                    <input type="date" value={bookDate} onChange={e => setBookDate(e.target.value)} className="w-full h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none text-black" />
                  </div>
                  <button onClick={submitBook} disabled={!bookName || !bookEmail} className="w-full h-11 rounded-xl font-bold text-sm text-black uppercase disabled:opacity-40 mt-2" style={{ backgroundColor: LIME }}>
                    Book Free Session
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

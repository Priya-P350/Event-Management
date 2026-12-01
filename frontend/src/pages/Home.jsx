import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventService } from '../services/serviceModules';
import { CountdownTimer } from '../components/CountdownTimer';
import { 
  Ticket, Calendar, MapPin, QrCode, ShieldCheck, ArrowRight, 
  Sparkles, Zap, CheckCircle2, Users, Waves, BookOpen, X
} from 'lucide-react';

export const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const guideDialogRef = useRef(null);

  useEffect(() => {
    eventService.getEvents({ status: 'registration_open' })
      .then(res => {
        if (res.success) setEvents(res.events);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = guideDialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e) => { pressedOutside = isOutside(e); };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const openQuickGuideDialog = () => {
    guideDialogRef.current?.showModal();
  };

  return (
    <div className="space-y-24 pb-20 relative z-10">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 lg:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#041124] border border-cyan-500/30 text-[#38bdf8] text-xs font-semibold uppercase tracking-widest shadow-[0_0_12px_rgba(0,242,254,0.15)]">
                <Sparkles className="w-3.5 h-3.5 text-[#38bdf8]" />
                Oceanic Event & Single-Use QR Pass Engine
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#e0f2fe] leading-none">
                Deep Sea Events. <br />
                <span className="bg-gradient-to-r from-[#00f2fe] via-[#38bdf8] to-[#e0f2fe] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,242,254,0.3)]">
                  Connect. Celebrate.
                </span>
              </h1>

              <p className="text-[#94b8d6] text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Discover world-class tech summits, ITI fairs, and gala workshops. Register seamlessly, pay securely via Razorpay, and receive your digital single-use QR pass instantly on email.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/events"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#0284c7] text-[#020817] font-black text-base hover:from-[#38bdf8] hover:to-[#00f2fe] hover:scale-[1.02] transition-all duration-200 border border-[#38bdf8] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,242,254,0.4)]"
                >
                  Explore Events <ArrowRight className="w-5 h-5 text-[#020817]" />
                </Link>

                <Link
                  to="/scanner"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#041124] border border-cyan-500/30 text-[#e0f2fe] hover:border-cyan-400 hover:bg-cyan-950/40 font-semibold text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                >
                  <QrCode className="w-5 h-5 text-[#38bdf8]" /> Gate Scanner
                </Link>

                <button
                  type="button"
                  onClick={openQuickGuideDialog}
                  className="w-full sm:w-auto px-5 py-4 rounded-xl bg-[#041124]/70 border border-cyan-500/25 text-[#94b8d6] hover:text-[#e0f2fe] hover:border-cyan-400 font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#38bdf8]" /> Pass Guide
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-8 border-t border-cyan-500/20 text-[#94b8d6] text-xs font-medium">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
                  <span>Razorpay Verified</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#38bdf8]" />
                  <span>Single-Use QR Pass</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                  <span>Atomic Check-in</span>
                </div>
              </div>
            </div>

            {/* Hero Graphic / Featured Showcase with Oceanic Glass Canvas */}
            <div className="relative">
              <div className="relative glass-card rounded-3xl p-6 border border-cyan-500/30 space-y-6 shadow-2xl overflow-hidden backdrop-blur-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="relative h-64 rounded-2xl overflow-hidden group border border-cyan-500/25">
                  <img
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                    alt="Featured Tech Summit"
                    fetchPriority="high"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/40 to-transparent"></div>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#00f2fe] to-[#0284c7] text-[#020817] font-black text-xs uppercase tracking-wider shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                    Featured Event
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#94b8d6] font-semibold uppercase tracking-wider">
                    <span>Technology • Grand Oceanic Convention Center</span>
                    <span className="text-[#38bdf8] font-mono font-bold">₹1,499.00</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#e0f2fe]">Global Tech Summit 2026</h3>
                  <p className="text-xs text-[#94b8d6] line-clamp-2 leading-relaxed">
                    Bringing together global visionaries in AI, Cloud Computing, Cybersecurity, and Web3 technologies.
                  </p>
                </div>

                {/* Live Countdown Component */}
                <CountdownTimer targetDate="2026-10-15" startTime="09:00:00" />

                <Link
                  to="/events/a1111111-1111-1111-1111-111111111111"
                  className="block w-full text-center py-3.5 rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#0284c7] hover:from-[#38bdf8] hover:to-[#00f2fe] text-[#020817] font-black text-sm border border-[#38bdf8] transition-all duration-200 shadow-[0_0_15px_rgba(0,242,254,0.35)]"
                >
                  View Details & Register
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS CATALOG */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[#38bdf8] font-semibold text-xs uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5" /> Live Events Catalog
            </div>
            <h2 className="text-3xl font-extrabold text-[#e0f2fe]">Upcoming Events</h2>
          </div>
          <Link
            to="/events"
            className="text-sm font-semibold text-[#94b8d6] hover:text-[#38bdf8] flex items-center gap-1.5 transition-colors"
          >
            View All Events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-96 rounded-2xl bg-[#041124] animate-pulse border border-cyan-500/20"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.slice(0, 3).map((evt) => (
              <div
                key={evt.id}
                className="group bg-[#041124]/85 border border-cyan-500/20 hover:border-cyan-400/60 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col shadow-xl hover:shadow-[0_10px_30px_rgba(0,242,254,0.15)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={evt.cover_image_url}
                    alt={evt.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-transparent"></div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#020817]/90 backdrop-blur-md border border-cyan-500/30 text-[#e0f2fe] font-bold text-[11px]">
                    {evt.category}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#00f2fe] to-[#0284c7] text-[#020817] font-black text-xs shadow-[0_0_10px_rgba(0,242,254,0.4)]">
                    ₹{evt.ticket_price}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-[#e0f2fe] group-hover:text-white transition-colors line-clamp-1">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-[#94b8d6] line-clamp-2 leading-relaxed">
                      {evt.description}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs text-[#94b8d6] pt-3 border-t border-cyan-500/20">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#38bdf8] shrink-0" />
                      <span>{new Date(evt.event_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {evt.start_time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#94b8d6] shrink-0" />
                      <span className="line-clamp-1">{evt.venue}</span>
                    </div>
                  </div>

                  <Link
                    to={`/events/${evt.id}`}
                    className="block text-center py-2.5 rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#0284c7] hover:from-[#38bdf8] hover:to-[#00f2fe] text-[#020817] font-extrabold text-xs border border-[#38bdf8] transition-all duration-200 shadow-[0_0_15px_rgba(0,242,254,0.35)]"
                  >
                    View Details & Ticket
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#041124]/70 border-y border-cyan-500/20 py-16 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[#38bdf8] font-semibold text-xs uppercase tracking-widest">End-To-End Guest Journey</span>
            <h2 className="text-3xl font-extrabold text-[#e0f2fe]">How EventHub Works</h2>
            <p className="text-xs text-[#94b8d6]">Four simple steps from registration to single-use gate entry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#020817] border border-cyan-500/20 hover:border-cyan-400 rounded-2xl p-6 relative space-y-4 transition-all duration-200 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#0284c7] text-[#020817] font-black flex items-center justify-center text-base shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                01
              </div>
              <h4 className="text-base font-bold text-[#e0f2fe]">Select Event & Register</h4>
              <p className="text-xs text-[#94b8d6] leading-relaxed">
                Choose your desired tech summit, ITI trade fair, or gala. Fill out basic attendee details.
              </p>
            </div>

            <div className="bg-[#020817] border border-cyan-500/20 hover:border-cyan-400 rounded-2xl p-6 relative space-y-4 transition-all duration-200 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#0284c7] text-[#020817] font-black flex items-center justify-center text-base shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                02
              </div>
              <h4 className="text-base font-bold text-[#e0f2fe]">Razorpay Secure Checkout</h4>
              <p className="text-xs text-[#94b8d6] leading-relaxed">
                Complete payment instantly using UPI, credit cards, or netbanking. Backend verifies HMAC signature.
              </p>
            </div>

            <div className="bg-[#020817] border border-cyan-500/20 hover:border-cyan-400 rounded-2xl p-6 relative space-y-4 transition-all duration-200 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#0284c7] text-[#020817] font-black flex items-center justify-center text-base shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                03
              </div>
              <h4 className="text-base font-bold text-[#e0f2fe]">Receive Digital QR Pass</h4>
              <p className="text-xs text-[#94b8d6] leading-relaxed">
                Receive an encrypted QR token pass on registered email, accessible in your dashboard or printable pass.
              </p>
            </div>

            <div className="bg-[#020817] border border-cyan-500/20 hover:border-cyan-400 rounded-2xl p-6 relative space-y-4 transition-all duration-200 shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#0284c7] text-[#020817] font-black flex items-center justify-center text-base shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                04
              </div>
              <h4 className="text-base font-bold text-[#e0f2fe]">Gate Camera Scan & Expiry</h4>
              <p className="text-xs text-[#94b8d6] leading-relaxed">
                Staff scans your QR pass at gate. System verifies identity, grants entry, and automatically marks it expired.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM FEATURES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-[#38bdf8] font-semibold text-xs uppercase tracking-widest">Built for Speed & Reliability</span>
          <h2 className="text-3xl font-extrabold text-[#e0f2fe]">Enterprise Event Management Capabilities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#041124]/90 p-6 rounded-2xl border border-cyan-500/20 space-y-3 shadow-xl">
            <QrCode className="w-8 h-8 text-[#38bdf8]" />
            <h3 className="text-lg font-bold text-[#e0f2fe]">Unpredictable Security QR Tokens</h3>
            <p className="text-xs text-[#94b8d6] leading-relaxed">
              No sensitive guest PII is stored inside raw QR text. Secure tokens verify server-side to eliminate forgery.
            </p>
          </div>

          <div className="bg-[#041124]/90 p-6 rounded-2xl border border-cyan-500/20 space-y-3 shadow-xl">
            <CheckCircle2 className="w-8 h-8 text-[#38bdf8]" />
            <h3 className="text-lg font-bold text-[#e0f2fe]">Atomic Check-In & Fraud Prevention</h3>
            <p className="text-xs text-[#94b8d6] leading-relaxed">
              Database-level transaction locks prevent duplicate entry when multiple gate staff scan tickets simultaneously.
            </p>
          </div>

          <div className="bg-[#041124]/90 p-6 rounded-2xl border border-cyan-500/20 space-y-3 shadow-xl">
            <Users className="w-8 h-8 text-[#38bdf8]" />
            <h3 className="text-lg font-bold text-[#e0f2fe]">Role-Based Access Control</h3>
            <p className="text-xs text-[#94b8d6] leading-relaxed">
              Separated roles for Super Admins, Event Organizers, Gate Staff Scanners, and Registered Guests.
            </p>
          </div>
        </div>
      </section>

      {/* NATIVE HTML5 <details> / <summary> FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 ocean-accordion" aria-labelledby="home-faq-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[#38bdf8] font-semibold text-xs uppercase tracking-widest">Quick Reference</span>
            <h2 id="home-faq-heading" className="text-3xl font-extrabold text-[#e0f2fe]">Frequently Asked Questions</h2>
          </div>
          <a
            href="/platform-guide.html"
            className="text-xs font-bold text-[#38bdf8] hover:underline flex items-center gap-1.5"
          >
            Open Full HTML Guide <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="space-y-3">
          <details open>
            <summary className="text-sm font-bold text-[#e0f2fe]">
              How does registration and QR pass generation work?
            </summary>
            <div className="px-5 pb-4 pl-10 text-xs text-[#94b8d6] leading-relaxed">
              First verify your email with our 6-digit OTP during sign up. Once logged in, pick any open event, pay via Razorpay if it is a paid pass (or confirm immediately for free events), and receive your unique QR pass in your Dashboard and email.
            </div>
          </details>

          <details>
            <summary className="text-sm font-bold text-[#e0f2fe]">
              Can an attendee use the same QR pass twice?
            </summary>
            <div className="px-5 pb-4 pl-10 text-xs text-[#94b8d6] leading-relaxed">
              No. Each ticket QR pass is strictly single-use. As soon as the event organizer or gate staff scans it at entry, the ticket is marked expired to prevent duplicate admission.
            </div>
          </details>

          <details>
            <summary className="text-sm font-bold text-[#e0f2fe]">
              How do organizers scan attendee QR passes?
            </summary>
            <div className="px-5 pb-4 pl-10 text-xs text-[#94b8d6] leading-relaxed">
              Event organizers log in with their own credentials and open the Gate Scanner console. Only passes belonging to events created by that organizer are validated and checked in.
            </div>
          </details>
        </div>
      </section>

      {/* NATIVE HTML5 <dialog> QUICK PASS GUIDE MODAL */}
      <dialog
        ref={guideDialogRef}
        closedby="any"
        aria-labelledby="quick-guide-dialog-title"
        className="ocean-dialog max-w-lg w-[calc(100%-2rem)] rounded-3xl bg-[#041124] border border-cyan-500/40 text-[#e0f2fe] p-6 sm:p-7 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-cyan-500/20 pb-4 mb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#38bdf8]">
              EventHub Pass Guide
            </span>
            <h1 id="quick-guide-dialog-title" className="text-xl font-black text-[#e0f2fe]">
              How Digital QR Entry Works
            </h1>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close pass guide dialog"
              autoFocus
              className="p-2 rounded-xl bg-[#020817] border border-cyan-500/30 text-[#94b8d6] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>

        <ol className="space-y-3 text-xs text-[#94b8d6] list-decimal pl-5 mb-6 leading-relaxed">
          <li><strong className="text-[#e0f2fe]">Verify Email:</strong> Register with a 6-digit OTP code sent to your inbox.</li>
          <li><strong className="text-[#e0f2fe]">Book an Event:</strong> Choose your preferred event and complete checkout.</li>
          <li><strong className="text-[#e0f2fe]">Show Your QR Pass:</strong> Present the QR pass sent to your email or Dashboard at the venue gate.</li>
        </ol>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-cyan-500/20">
          <a
            href="/platform-guide.html"
            className="px-4 py-2.5 rounded-xl bg-[#020817] border border-cyan-500/30 text-xs font-bold text-[#38bdf8] hover:border-cyan-400"
          >
            Read Full HTML Handbook
          </a>
          <form method="dialog">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#0284c7] text-[#020817] font-black text-xs cursor-pointer"
            >
              Got It
            </button>
          </form>
        </div>
      </dialog>

    </div>
  );
};

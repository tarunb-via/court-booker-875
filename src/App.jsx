import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Trophy, Waves, AlertCircle } from 'lucide-react';
import BookingForm from './components/BookingForm';
import BookingList from './components/BookingList';

const initialForm = {
  date: '',
  time: '',
  members: 2,
};

const perks = [
  { icon: Trophy, title: 'Fast reservations', text: 'Players can lock in a court from any device in seconds.' },
  { icon: Waves, title: 'Smooth experience', text: 'A calm, mobile-first flow that feels effortless on the go.' },
  { icon: MapPin, title: 'Always accessible', text: 'Perfect for members booking from home, work, or on the commute.' },
];

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    try {
      setError('');
      const { data } = await axios.get('/api/bookings');
      setBookings(data);
    } catch {
      setError('We could not load bookings right now. Please try again.');
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const nextAvailable = useMemo(() => {
    if (!bookings.length) return 'Open all day';
    return `${bookings[0].dateLabel} at ${bookings[0].time}`;
  }, [bookings]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/bookings', {
        ...form,
        members: Number(form.members),
      });
      setForm(initialForm);
      await fetchBookings();
    } catch (submitError) {
      setError(submitError.response?.data?.error || 'Unable to save your booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <section className="px-4 pb-10 pt-6 sm:px-5 md:pb-16 md:pt-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[32px] bg-gradient-to-br from-court-600 via-court-500 to-night-900 px-5 py-8 text-white shadow-glow sm:px-8 sm:py-10"
          >
            <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-court-100">Squash club booking</p>
                <h1 className="mt-3 max-w-xl text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Let members reserve your squash court from anywhere.
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-court-50 sm:text-lg">
                  Share one simple page where players choose a date, pick a time, enter the number of visiting members, and confirm instantly.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur">Next opening: {nextAvailable}</div>
                  <div className="rounded-full bg-clay-500/90 px-4 py-2 text-sm font-medium text-white">Mobile-friendly booking flow</div>
                </div>
              </div>
              <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-court-100">Why members love it</p>
                <div className="mt-4 space-y-4">
                  {perks.map(({ icon: Icon, title, text }) => (
                    <div key={title} className="flex gap-3 rounded-2xl bg-white/10 p-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold">{title}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-court-50">{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-8 grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
            <BookingForm form={form} onChange={handleChange} onSubmit={handleSubmit} loading={loading} />

            <section className="space-y-4">
              <div className="rounded-[28px] bg-white p-5 shadow-sm sm:p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-6 w-6 text-court-500" />
                  <div>
                    <h2 className="text-xl font-semibold text-night-900">Today&apos;s booking board</h2>
                    <p className="mt-2 text-base leading-relaxed text-night-500">
                      Keep an eye on upcoming reservations and make sure every group arrives to a ready-to-play court.
                    </p>
                  </div>
                </div>
              </div>

              {error ? (
                <div className="rounded-[28px] border border-clay-200 bg-clay-50 p-5 text-clay-800 shadow-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5" />
                    <div>
                      <p className="font-semibold">Something needs attention</p>
                      <p className="mt-1 text-sm leading-relaxed">{error}</p>
                    </div>
                  </div>
                </div>
              ) : null}

              {pageLoading ? (
                <div className="rounded-[28px] bg-white p-6 shadow-sm">
                  <div className="h-6 w-40 animate-pulse rounded-full bg-court-100" />
                  <div className="mt-4 h-24 animate-pulse rounded-[24px] bg-court-50" />
                </div>
              ) : (
                <BookingList bookings={bookings} />
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}

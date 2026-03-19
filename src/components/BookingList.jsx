import { motion } from 'framer-motion';
import { Clock3, Users, CalendarCheck2 } from 'lucide-react';

export default function BookingList({ bookings }) {
  if (!bookings.length) {
    return (
      <div className="rounded-[28px] bg-white/90 p-6 shadow-sm">
        <CalendarCheck2 className="h-10 w-10 text-court-500" />
        <h3 className="mt-4 text-xl font-semibold text-night-900">No bookings yet</h3>
        <p className="mt-2 text-base leading-relaxed text-night-500">
          Your next reservation will appear here with the date, time, and number of players.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking, index) => (
        <motion.div
          key={booking.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: index * 0.08 }}
          className="rounded-[28px] bg-white p-5 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay-600">Upcoming booking</p>
              <h3 className="mt-2 text-xl font-semibold text-night-900">{booking.dateLabel}</h3>
            </div>
            <div className="rounded-full bg-court-100 px-3 py-1 text-sm font-semibold text-court-700">Court 1</div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-court-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-night-700">
                <Clock3 className="h-4 w-4 text-court-600" />
                Start time
              </div>
              <p className="mt-2 text-lg font-semibold text-night-900">{booking.time}</p>
            </div>
            <div className="rounded-2xl bg-clay-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-night-700">
                <Users className="h-4 w-4 text-clay-600" />
                Members visiting
              </div>
              <p className="mt-2 text-lg font-semibold text-night-900">{booking.members}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

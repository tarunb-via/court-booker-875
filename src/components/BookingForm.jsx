import { CalendarDays, Clock3, Users } from 'lucide-react';
import clsx from 'clsx';

const fields = [
  { name: 'date', label: 'Booking date', type: 'date', icon: CalendarDays },
  { name: 'time', label: 'Start time', type: 'time', icon: Clock3 },
  { name: 'members', label: 'Visiting members', type: 'number', icon: Users, min: 1, max: 8 },
];

export default function BookingForm({ form, onChange, onSubmit, loading }) {
  return (
    <form onSubmit={onSubmit} className="rounded-[28px] bg-white p-5 shadow-glow sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-court-600">Reserve your slot</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-night-900">Book the court in under a minute</h2>
      </div>

      <div className="space-y-4">
        {fields.map(({ name, label, type, icon: Icon, min, max }) => (
          <label key={name} className="block">
            <span className="mb-2 block text-sm font-medium text-night-700">{label}</span>
            <div className="flex min-h-[56px] items-center gap-3 rounded-2xl bg-court-50 px-4 ring-1 ring-court-100 transition focus-within:ring-2 focus-within:ring-court-400">
              <Icon className="h-5 w-5 text-court-600" />
              <input
                required
                name={name}
                type={type}
                min={min}
                max={max}
                value={form[name]}
                onChange={onChange}
                className="w-full bg-transparent text-base text-night-900 outline-none"
              />
            </div>
          </label>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className={clsx(
          'mt-6 flex min-h-[52px] w-full items-center justify-center rounded-full px-6 py-3 text-base font-semibold text-white transition-all',
          loading ? 'bg-court-300' : 'bg-night-900 hover:-translate-y-0.5 hover:bg-night-700 active:scale-[0.98]'
        )}
      >
        {loading ? 'Saving your booking...' : 'Confirm booking'}
      </button>
    </form>
  );
}

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  Wrench,
  Building2,
  CheckCircle2,
  AlertCircle,
  Laptop,
  PhoneCall,
  MapPin,
  Flame,
  Plus,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';
import { AppointmentSlot, SupportMethod } from '../types';

interface ScheduleCalendarViewProps {
  setActiveTab: (tab: string) => void;
}

export const ScheduleCalendarView: React.FC<ScheduleCalendarViewProps> = ({ setActiveTab }) => {
  const {
    appointments,
    technicians,
    clients,
    selectedClientId,
    scheduleAppointment,
    currentUser,
    activeRole,
    settings
  } = useApp();

  const [selectedDate, setSelectedDate] = useState('2026-08-23');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // New Booking Form state
  const [bookingForm, setBookingForm] = useState({
    clientId: selectedClientId || clients[0]?.id || '',
    technicianId: technicians[0]?.id || '',
    date: '2026-08-23',
    startTime: '09:00',
    durationMinutes: 30,
    supportMethod: 'remote' as SupportMethod,
    purpose: 'Routine PBX Extension Check & Voice VLAN Quality Test',
    ticketNumber: 'SL-2026-000128'
  });

  const [bookingError, setBookingError] = useState<string | null>(null);

  // Available Time Slots during KSA business hours (08:00 AM - 04:00 PM)
  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30'
  ];

  const currentClient = clients.find(c => c.id === bookingForm.clientId) || clients[0];
  const isVIP = currentClient?.customerPriority === 'VIP';

  // Check double-booking
  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);

    // Double booking validation
    const conflict = appointments.find(
      a => a.date === bookingForm.date &&
           a.startTime === bookingForm.startTime &&
           a.technicianId === bookingForm.technicianId &&
           a.status !== 'cancelled'
    );

    if (conflict) {
      setBookingError(`Conflict: ${conflict.technicianName} is already booked at ${bookingForm.startTime} on this date.`);
      return;
    }

    const tech = technicians.find(t => t.id === bookingForm.technicianId);
    const client = clients.find(c => c.id === bookingForm.clientId);

    scheduleAppointment({
      ticketId: `tkt_manual_${Date.now()}`,
      ticketNumber: bookingForm.ticketNumber,
      clientId: client?.id || 'client_safwa',
      clientName: client?.companyName || 'Al-Safwa Specialized Hospital',
      technicianId: tech?.id || technicians[0].id,
      technicianName: tech?.name || 'Ahmed Al-Harbi',
      date: bookingForm.date,
      startTime: bookingForm.startTime,
      durationMinutes: bookingForm.durationMinutes,
      supportMethod: bookingForm.supportMethod,
      status: 'confirmed',
      purpose: bookingForm.purpose,
      isVIP: isVIP
    });

    setIsBookingModalOpen(false);
  };

  const dayAppointments = appointments.filter(a => a.date === selectedDate);

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CalendarIcon className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">KSA Support Scheduling & Calendar</h1>
            <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/30">
              Asia/Riyadh Timezone
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Standard support window: 08:00 AM – 04:00 PM KSA • VIP clients access flexible emergency windows.
          </p>
        </div>

        <button
          onClick={() => setIsBookingModalOpen(true)}
          className="flex items-center space-x-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-950/40 cursor-pointer w-fit"
        >
          <Plus className="h-4 w-4" />
          <span>Book Support Session</span>
        </button>
      </div>

      {/* Date Navigator Bar */}
      <div className="flex items-center justify-between bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSelectedDate('2026-08-22')}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              selectedDate === '2026-08-22' ? 'bg-cyan-600 text-white border-cyan-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            Yesterday (Aug 22)
          </button>
          <button
            onClick={() => setSelectedDate('2026-08-23')}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              selectedDate === '2026-08-23' ? 'bg-cyan-600 text-white border-cyan-500 font-bold' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            Today (Aug 23, 2026)
          </button>
          <button
            onClick={() => setSelectedDate('2026-08-24')}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              selectedDate === '2026-08-24' ? 'bg-cyan-600 text-white border-cyan-500' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            Tomorrow (Aug 24)
          </button>
        </div>

        <div className="text-xs text-slate-300 font-semibold flex items-center space-x-2">
          <Clock className="h-4 w-4 text-cyan-400" />
          <span>{dayAppointments.length} Appointment(s) Scheduled for {selectedDate}</span>
        </div>
      </div>

      {/* Main Grid: Technician Heatmap & Daily Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Daily Timeline Matrix (8 Cols) */}
        <div className="lg:col-span-8 rounded-3xl border border-slate-800 bg-slate-900 p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              KSA Working Hours Slot Matrix (08:00 - 16:00)
            </h3>
            <span className="text-[11px] text-slate-400 font-mono">AST (UTC+3)</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar pr-1">
            {timeSlots.map(time => {
              const matchedApt = dayAppointments.find(a => a.startTime === time);

              return (
                <div
                  key={time}
                  className={`flex items-center p-3 rounded-2xl border transition-all ${
                    matchedApt
                      ? matchedApt.isVIP
                        ? 'border-amber-500/40 bg-amber-950/20'
                        : 'border-cyan-500/40 bg-cyan-950/20'
                      : 'border-slate-800/80 bg-slate-800/30'
                  }`}
                >
                  {/* Time Label */}
                  <div className="w-20 shrink-0 font-mono text-xs font-bold text-slate-300">
                    {time}
                  </div>

                  {/* Slot Contents */}
                  {matchedApt ? (
                    <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-white">{matchedApt.clientName}</span>
                          {matchedApt.isVIP && (
                            <span className="text-[9px] font-bold text-amber-300 bg-amber-500/20 px-1 py-0.2 rounded border border-amber-500/40">
                              VIP
                            </span>
                          )}
                          <span className="font-mono text-[10px] text-cyan-400">{matchedApt.ticketNumber}</span>
                        </div>
                        <p className="text-[11px] text-slate-300">{matchedApt.purpose}</p>
                      </div>

                      <div className="flex items-center space-x-3 text-xs">
                        <span className="text-slate-300 font-medium flex items-center">
                          <Wrench className="h-3 w-3 text-emerald-400 mr-1" />
                          {matchedApt.technicianName}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300 uppercase">
                          {matchedApt.supportMethod} ({matchedApt.durationMinutes}m)
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-between text-xs text-slate-500">
                      <span>Available Slot</span>
                      <button
                        onClick={() => {
                          setBookingForm(prev => ({ ...prev, startTime: time, date: selectedDate }));
                          setIsBookingModalOpen(true);
                        }}
                        className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
                      >
                        + Book
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Technician Workload Sidebar (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 space-y-3 shadow-xl">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Wrench className="h-4 w-4 text-emerald-400" />
              <span>Technician Daily Availability</span>
            </h3>

            <div className="space-y-3">
              {technicians.map(tech => {
                const bookedCount = dayAppointments.filter(a => a.technicianId === tech.id).length;
                return (
                  <div key={tech.id} className="p-3 rounded-2xl border border-slate-800 bg-slate-800/40 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">{tech.name}</span>
                      <span className="font-mono text-emerald-400">{bookedCount} sessions booked</span>
                    </div>
                    <div className="text-[10px] text-slate-400">{tech.jobTitle} • {tech.workingHours}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-indigo-950/30 to-slate-900 p-5 space-y-2 text-xs">
            <div className="font-bold text-white flex items-center space-x-1.5">
              <Flame className="h-4 w-4 text-amber-400" />
              <span>Smart Level SLA Guarantee</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Appointments booked through the portal guarantee dedicated technician reservation with zero double-booking overlaps.
            </p>
          </div>
        </div>
      </div>

      {/* Book Appointment Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <CalendarIcon className="h-5 w-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Schedule Support Session</h3>
              </div>
              <button onClick={() => setIsBookingModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            {bookingError && (
              <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs text-rose-300 flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{bookingError}</span>
              </div>
            )}

            <form onSubmit={handleCreateBooking} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Target Client</label>
                <select
                  value={bookingForm.clientId}
                  onChange={e => setBookingForm({ ...bookingForm, clientId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.companyName} {c.customerPriority === 'VIP' ? '(VIP)' : ''}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Assigned Specialist</label>
                <select
                  value={bookingForm.technicianId}
                  onChange={e => setBookingForm({ ...bookingForm, technicianId: e.target.value })}
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                >
                  {technicians.map(t => (
                    <option key={t.id} value={t.id}>{t.name} ({t.jobTitle})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Date</label>
                  <input
                    type="date"
                    value={bookingForm.date}
                    onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Start Time (KSA)</label>
                  <select
                    value={bookingForm.startTime}
                    onChange={e => setBookingForm({ ...bookingForm, startTime: e.target.value })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  >
                    {timeSlots.map(t => (
                      <option key={t} value={t}>{t} KSA</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-medium mb-1">Duration</label>
                  <select
                    value={bookingForm.durationMinutes}
                    onChange={e => setBookingForm({ ...bookingForm, durationMinutes: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  >
                    <option value={15}>15 Minutes</option>
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes</option>
                    <option value={60}>60 Minutes (1 Hour)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-medium mb-1">Support Method</label>
                  <select
                    value={bookingForm.supportMethod}
                    onChange={e => setBookingForm({ ...bookingForm, supportMethod: e.target.value as SupportMethod })}
                    className="w-full rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-white text-xs focus:outline-none focus:border-cyan-500"
                  >
                    <option value="remote">Remote (AnyDesk)</option>
                    <option value="phone">Phone Call</option>
                    <option value="site_visit">On-Site Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Purpose / Session Scope</label>
                <textarea
                  rows={2}
                  value={bookingForm.purpose}
                  onChange={e => setBookingForm({ ...bookingForm, purpose: e.target.value })}
                  placeholder="e.g. CCTV recording playback audit & camera 12 focus realignment..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white text-xs focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 shadow-md cursor-pointer"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

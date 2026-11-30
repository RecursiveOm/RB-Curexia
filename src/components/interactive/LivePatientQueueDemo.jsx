import { useEffect, useRef, useState } from 'react';

const INITIAL_PATIENTS = [
  {
    id: 'p1',
    token: '#OPD-01',
    name: 'Mr. Aarav Sharma',
    ageSex: '44 yrs · M',
    intake: 'Biometric Kiosk ID Verified',
    department: 'Cardiology · Clinical Mode e-Rx',
    vitals: 'BP 120/80 · HR 72 bpm',
    status: 'In Room',
    waitTime: '0m'
  },
  {
    id: 'p2',
    token: '#OPD-02',
    name: 'Ms. Priya Kapoor',
    ageSex: '31 yrs · F',
    intake: 'WhatsApp QR Chairside Check-in',
    department: 'General OPD · EHR Dossier Active',
    vitals: 'SpO2 99% · Temp 98.6°F',
    status: 'Next',
    waitTime: '4m'
  },
  {
    id: 'p3',
    token: '#OPD-03',
    name: 'Dr. Rajesh Mehta',
    ageSex: '52 yrs · M',
    intake: 'Digital Stylus Prescription Refill',
    department: 'Diabetology · Longitudinal Trends',
    vitals: 'HbA1c 6.8% · Fasting 112',
    status: 'Waiting',
    waitTime: '12m'
  },
  {
    id: 'p4',
    token: '#OPD-04',
    name: 'Mrs. Sneha Joshi',
    ageSex: '28 yrs · F',
    intake: 'Labonix Gateway Rapid Blood Panel',
    department: 'Antenatal Check · Safe Drug Locker',
    vitals: 'BP 110/70 · Safe Rxs Only',
    status: 'Waiting',
    waitTime: '18m'
  }
];

const INFLUX_NAMES = [
  { name: 'Vikram Malhotra', ageSex: '38 yrs · M', dept: 'Orthopedics · Fracture Review', intake: 'Facial Biometric Touchless' },
  { name: 'Ananya Rao', ageSex: '24 yrs · F', dept: 'Dermatology · Skin Lesion AI Scan', intake: 'WhatsApp QR Pre-booked' },
  { name: 'Rohan Deshmukh', ageSex: '61 yrs · M', dept: 'Neurology · Post-Stroke Ambulatory', intake: 'Medicore Wearable Vitals Alert' },
  { name: 'Kavita Patel', ageSex: '49 yrs · F', dept: 'Endocrinology · Thyroid Follow-up', intake: 'Labonix LIS Fast Track' }
];

export default function LivePatientQueueDemo() {
  const [queue, setQueue] = useState(INITIAL_PATIENTS);
  const [influxCount, setInfluxCount] = useState(4);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const handleSimulateInflux = () => {
    const nextIdx = influxCount % INFLUX_NAMES.length;
    const template = INFLUX_NAMES[nextIdx];
    const newTokenNum = String(queue.length + 1).padStart(2, '0');
    const newPatient = {
      id: `p-${Date.now()}`,
      token: `#OPD-${newTokenNum}`,
      name: template.name,
      ageSex: template.ageSex,
      intake: template.intake,
      department: template.dept,
      vitals: 'Vitals Triaged · Auto-synced',
      status: 'Waiting',
      waitTime: '15m'
    };

    setQueue((prev) => [newPatient, ...prev]);
    setInfluxCount((c) => c + 1);
    showToast(`Influx event: ${template.name} added via ${template.intake}`);
  };

  const cycleStatus = (id) => {
    const STATUS_FLOW = {
      Waiting: 'Next',
      Next: 'In Room',
      'In Room': 'Completed',
      Completed: 'Waiting'
    };

    setQueue((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const next = STATUS_FLOW[item.status] || 'Waiting';
          showToast(`Updated ${item.name} → ${next}`);
          return { ...item, status: next };
        }
        return item;
      })
    );
  };

  const activePatients = queue.filter((p) => p.status !== 'Completed').length;

  return (
    <div className="w-full h-full rounded-3xl bg-[#140626] border border-purple-400/25 p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.65)] relative overflow-hidden space-y-5 flex flex-col justify-between">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-fuchsia-600/15 rounded-full blur-[90px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10 relative z-10">
        <div>
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-fuchsia-300 font-semibold block mb-1">
            LIVE QUEUE SIMULATOR
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
            Click any patient to advance stage
          </h3>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-[11px] font-mono text-purple-200/85">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{activePatients} active · Auto-sync</span>
          </div>

          <button
            onClick={handleSimulateInflux}
            type="button"
            className="px-4 py-1.5 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/45 hover:bg-fuchsia-500/35 text-xs font-semibold text-fuchsia-100 transition-all cursor-pointer active:scale-95"
          >
            + Sim Influx
          </button>
        </div>
      </div>

      {/* Queue Rows */}
      <div className="space-y-2.5 relative z-10">
        {queue.map((patient) => {
          let badgeStyle = 'bg-amber-400/15 text-amber-200 border-amber-300/35';
          if (patient.status === 'In Room') {
            badgeStyle = 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
          } else if (patient.status === 'Next') {
            badgeStyle = 'bg-fuchsia-500/25 text-fuchsia-200 border-fuchsia-400/45';
          } else if (patient.status === 'Completed') {
            badgeStyle = 'bg-white/5 text-purple-300/50 border-white/10 line-through';
          }

          return (
            <button
              key={patient.id}
              type="button"
              onClick={() => cycleStatus(patient.id)}
              title="Click to advance consultation stage"
              className="w-full text-left p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-fuchsia-400/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer group"
            >
              <div className="flex items-start sm:items-center gap-3 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#0B0314] border border-fuchsia-400/30 font-mono text-xs text-fuchsia-200 shrink-0">
                  {patient.token}
                </span>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display font-semibold text-sm text-white group-hover:text-fuchsia-200 transition-colors">
                      {patient.name}
                    </span>
                    <span className="text-[11px] font-mono text-purple-200/60">
                      ({patient.ageSex})
                    </span>
                  </div>
                  <p className="text-[11px] text-purple-200/70 truncate">
                    {patient.department} · <span className="text-fuchsia-200/90">{patient.intake}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                <span className="text-[11px] font-mono text-cyan-300/85 hidden md:inline">
                  {patient.vitals}
                </span>

                <span
                  className={`px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider ${badgeStyle}`}
                >
                  {patient.status}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Real-time Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="px-4 py-2 rounded-xl bg-fuchsia-950/80 border border-fuchsia-400/40 text-xs font-mono text-fuchsia-200 flex items-center gap-2 relative z-10"
        >
          <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer Instructions */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-purple-200/60 pt-2 border-t border-white/[0.06] relative z-10">
        <span>Click any row to cycle Waiting → Next → In Room → Completed</span>
        <span>AES-256 Telemetry</span>
      </div>
    </div>
  );
}

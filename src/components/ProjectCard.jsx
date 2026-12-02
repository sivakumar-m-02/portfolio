import { motion } from 'framer-motion';
import { Activity, Calendar, CheckCircle2, FileText, Gauge, QrCode, TrendingUp } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

const accentClasses = {
  signal: { text: 'text-accent-signal', dot: 'bg-signal', tag: 'border-signal/30 text-accent-signal' },
  amber: { text: 'text-accent-amber', dot: 'bg-amber', tag: 'border-amber/30 text-accent-amber' },
  mint: { text: 'text-accent-mint', dot: 'bg-mint', tag: 'border-mint/30 text-accent-mint' },
};

function UtilityDashboard() {
  const stats = [
    { label: 'Active Meters', value: '14,820', icon: Gauge },
    { label: 'Invoices Issued', value: '9,410', icon: FileText },
  ];

  const workflows = [
    { label: 'Meter Reading Validation', status: 'Synced' },
    { label: 'GL Batch & Collections', status: 'Active' },
    { label: 'Field Dispatch Cases', status: '18 open' },
  ];

  return (
    <div className="relative w-[280px] sm:w-[310px]">
      <div className="rounded-2xl bg-gradient-to-b from-white/10 to-white/[0.02] p-[3px] shadow-glass">
        <div className="overflow-hidden rounded-[14px] border border-white/10 bg-base-900">
          {/* Browser chrome */}
          <div className="flex items-center justify-between border-b border-white/10 bg-base-950/80 px-3.5 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-ink-500">
              Utility Console
            </span>
            <Activity size={12} className="text-accent-signal" />
          </div>

          <div className="bg-gradient-to-b from-base-850 to-base-900 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-ink-100">Municipal Billing</p>
              <span className="rounded-full border border-signal/30 px-2 py-0.5 font-mono text-[9px] text-signal-soft">
                Super Admin
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {stats.map(({ label, value, icon: Icon }) => (
                <div key={label} className="glass-strong rounded-xl p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-fg-muted">{label}</span>
                    <Icon size={12} className="text-accent-signal" />
                  </div>
                  <p className="mt-1 font-display text-sm font-semibold text-fg-primary">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              {workflows.map((w) => (
                <div
                  key={w.label}
                  className="glass-strong flex items-center justify-between rounded-xl px-3 py-2"
                >
                  <span className="truncate text-[11px] text-fg-primary">{w.label}</span>
                  <span className="ml-2 shrink-0 font-mono text-[9px] text-accent-signal">
                    {w.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EventScreen() {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-base-850 to-base-900 px-4 pt-10">
      <p className="text-center font-mono text-[9px] uppercase tracking-widest text-ink-500">Schedule</p>
      <div className="mt-5 space-y-3">
        {[
          { time: '09:00', title: 'Keynote: Scaling Mobile' },
          { time: '10:30', title: 'Workshop: Offline Sync' },
          { time: '13:00', title: 'Panel: AI in Production' },
        ].map((s) => (
          <div key={s.time} className="glass-strong flex items-center gap-3 rounded-xl p-3">
            <Calendar size={14} className="shrink-0 text-accent-amber" />
            <div className="min-w-0">
              <p className="truncate text-xs text-fg-primary">{s.title}</p>
              <p className="text-[10px] text-fg-muted">{s.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="glass-strong mt-4 flex items-center justify-center gap-2 rounded-xl p-3">
        <QrCode size={16} className="text-accent-amber" />
        <span className="text-xs font-medium text-fg-primary">Check in</span>
      </div>
    </div>
  );
}

function FinanceScreen() {
  const bars = [40, 70, 55, 90, 65, 35];
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-base-850 to-base-900 px-4 pt-10">
      <p className="text-center font-mono text-[9px] uppercase tracking-widest text-ink-500">This month</p>
      <div className="glass-strong mt-5 rounded-xl p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-fg-muted">Total spent</p>
          <TrendingUp size={14} className="text-accent-mint" />
        </div>
        <p className="mt-1 font-display text-xl font-semibold text-fg-primary">₹24,680</p>
        <div className="mt-4 flex h-16 items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-mint/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="glass-strong mt-4 rounded-xl p-3">
        <p className="font-mono text-[9px] font-medium text-accent-mint">Say it, don't type it</p>
        <p className="mt-2 text-xs text-fg-primary">"Groceries, 1200 rupees"</p>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, reverse = false }) {
  const accent = accentClasses[project.accent] ?? accentClasses.signal;
  const Screen = project.frame === 'event' ? EventScreen : FinanceScreen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className={`glass grid grid-cols-1 items-center gap-10 rounded-tile p-8 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] ${
        reverse ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="mx-auto">
        {project.frame === 'utility' ? (
          <UtilityDashboard />
        ) : (
          <PhoneFrame size="small">
            <Screen />
          </PhoneFrame>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center gap-2">
          <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
          <span className={`font-mono text-xs font-semibold ${accent.text}`}>{project.role}</span>
        </div>
        <h3 className="font-display text-2xl font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-3 leading-relaxed text-fg-secondary">{project.description}</p>

        <ul className="mt-5 space-y-2.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-fg-secondary">
              <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${accent.text}`} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className={`rounded-full border px-3 py-1 text-xs font-medium ${accent.tag}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

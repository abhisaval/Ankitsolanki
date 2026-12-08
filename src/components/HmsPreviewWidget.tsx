import { useState } from 'react';
import { Calendar, CreditCard, FileText, Stethoscope, UserCheck } from 'lucide-react';

interface HmsPreviewWidgetProps {
  variant: 'ehr' | 'billing';
  interactive?: boolean;
}

const SAMPLE_PATIENTS = [
  { uhid: 'MC-2041', name: 'Aarav Desai', dept: 'Cardiology', token: 'OPD-14', bp: '122/78', status: 'In Consult' },
  { uhid: 'MC-2042', name: 'Meera Joshi', dept: 'Gynaecology', token: 'OPD-15', bp: '116/74', status: 'Waiting' },
  { uhid: 'MC-2043', name: 'Karan Shah', dept: 'Orthopaedics', token: 'OPD-16', bp: '128/82', status: 'Cleared' },
];

const SAMPLE_INVOICES = [
  { id: 'INV-882', patient: 'Aarav Desai', items: 'OPD Consult + ECG', amount: '₹1,450', mode: 'UPI Settled' },
  { id: 'INV-883', patient: 'Meera Joshi', items: 'Ultrasound + Panel', amount: '₹2,800', mode: 'Insurance' },
  { id: 'INV-884', patient: 'Karan Shah', items: 'X-Ray + Pharmacy', amount: '₹1,920', mode: 'Pending' },
];

export function HmsPreviewWidget({ variant, interactive = false }: HmsPreviewWidgetProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (variant === 'ehr') {
    const active = SAMPLE_PATIENTS[selectedIdx];
    return (
      <div className="w-full h-full bg-[#0A0C16] p-4 md:p-5 flex flex-col justify-between gap-3 select-none">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-semibold text-white">MedCore EHR Desk</span>
          </div>
          <span className="font-mono-tabular text-[11px] text-slate-400">
            OPD Queue · 24 Active
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
            <div className="text-[10px] text-slate-400">Waiting</div>
            <div className="font-mono-tabular text-base font-bold text-white mt-0.5">09</div>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
            <div className="text-[10px] text-slate-400">Avg Wait</div>
            <div className="font-mono-tabular text-base font-bold text-cyan-300 mt-0.5">08m</div>
          </div>
          <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
            <div className="text-[10px] text-slate-400">Rx Issued</div>
            <div className="font-mono-tabular text-base font-bold text-violet-300 mt-0.5">37</div>
          </div>
        </div>

        <div className="space-y-1.5">
          {SAMPLE_PATIENTS.map((row, idx) => {
            const isSelected = idx === selectedIdx;
            const Content = (
              <div
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors border ${
                  isSelected
                    ? 'bg-violet-500/15 border-violet-400/40 text-white'
                    : 'bg-white/[0.02] border-white/5 text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono-tabular text-[11px] text-cyan-300 shrink-0">
                    {row.token}
                  </span>
                  <span className="font-medium truncate">{row.name}</span>
                </div>
                <span className="text-[11px] text-slate-400 shrink-0">{row.dept}</span>
              </div>
            );

            return interactive ? (
              <button
                key={row.uhid}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
              >
                {Content}
              </button>
            ) : (
              <div key={row.uhid}>{Content}</div>
            );
          })}
        </div>

        <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-200 font-medium">{active.name}</span>
            <span className="text-slate-500">·</span>
            <span className="font-mono-tabular text-slate-400">BP {active.bp}</span>
          </div>
          <span className="text-[11px] font-medium text-cyan-300">{active.status}</span>
        </div>
      </div>
    );
  }

  const activeInv = SAMPLE_INVOICES[selectedIdx];
  return (
    <div className="w-full h-full bg-[#0A0C16] p-4 md:p-5 flex flex-col justify-between gap-3 select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-violet-400" />
          <span className="text-xs font-semibold text-white">CarePulse Billing Ledger</span>
        </div>
        <span className="font-mono-tabular text-[11px] text-slate-400">
          GST · UPI Ready
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
          <div className="text-[10px] text-slate-400">Today Collection</div>
          <div className="font-mono-tabular text-base font-bold text-white mt-0.5">₹84,650</div>
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-white/5 p-2.5">
          <div className="text-[10px] text-slate-400">Reconciled</div>
          <div className="font-mono-tabular text-base font-bold text-cyan-300 mt-0.5">99.4%</div>
        </div>
      </div>

      <div className="space-y-1.5">
        {SAMPLE_INVOICES.map((inv, idx) => {
          const isSelected = idx === selectedIdx;
          const RowInner = (
            <div
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors border ${
                isSelected
                  ? 'bg-cyan-500/15 border-cyan-400/40 text-white'
                  : 'bg-white/[0.02] border-white/5 text-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                <span className="font-medium truncate">{inv.patient}</span>
              </div>
              <span className="font-mono-tabular text-cyan-300 shrink-0">{inv.amount}</span>
            </div>
          );

          return interactive ? (
            <button
              key={inv.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="w-full block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
            >
              {RowInner}
            </button>
          ) : (
            <div key={inv.id}>{RowInner}</div>
          );
        })}
      </div>

      <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Calendar className="w-3.5 h-3.5 text-violet-400 shrink-0" />
          <span className="text-slate-300 truncate">{activeInv.items}</span>
        </div>
        <span className="text-[11px] font-medium text-violet-300 shrink-0">{activeInv.mode}</span>
      </div>
    </div>
  );
}

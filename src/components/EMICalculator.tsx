import { useId, useMemo, useState } from 'react';
import { site } from '../config/site.config';
import { calcEmi, formatMoney, formatShort } from '../lib/utils';
import { WhatsAppButton } from './CTAButtons';

/** Client-side EMI calculator (reducing balance). Indicative figures only. */
export default function EMICalculator({ defaultAmount, compact }: { defaultAmount?: number; compact?: boolean }) {
  const t = site.emi;
  const [amount, setAmount] = useState(defaultAmount ?? t.defaults.amount);
  const [rate, setRate] = useState(t.defaults.rate);
  const [tenure, setTenure] = useState(t.defaults.tenure);
  const r = useMemo(() => calcEmi(amount, rate, tenure), [amount, rate, tenure]);
  const principalShare = r.total ? (amount / r.total) * 100 : 100;

  return (
    <div className={`grid gap-8 bg-paper p-6 sm:p-10 ${compact ? '' : 'lg:grid-cols-2 lg:gap-14'}`}>
      <div className="space-y-8">
        <Slider label={t.loanAmount} value={amount} min={t.limits.amount[0]} max={t.limits.amount[1]} step={100000} onChange={setAmount} display={formatShort(amount)} />
        <Slider label={t.rate} value={rate} min={t.limits.rate[0]} max={t.limits.rate[1]} step={0.05} onChange={setRate} display={`${rate.toFixed(2)}%`} />
        <Slider label={t.tenure} value={tenure} min={t.limits.tenure[0]} max={t.limits.tenure[1]} step={1} onChange={setTenure} display={`${tenure}`} />
      </div>
      <div className="flex flex-col justify-between gap-8 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
        <div aria-live="polite">
          <p className="label">{t.monthly}</p>
          <p className="font-display text-5xl text-teal sm:text-6xl">{formatMoney(r.emi)}</p>
          <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-terra/25" aria-hidden>
            <div className="h-full bg-teal transition-all duration-500" style={{ width: `${principalShare}%` }} />
          </div>
          <dl className="mt-5 grid grid-cols-3 gap-4 text-[13px]">
            <div>
              <dt className="flex items-center gap-1.5 text-mute"><span className="h-2 w-2 rounded-full bg-teal" />{t.principal}</dt>
              <dd className="mt-1 font-semibold">{formatShort(amount)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-mute"><span className="h-2 w-2 rounded-full bg-terra/60" />{t.interest}</dt>
              <dd className="mt-1 font-semibold">{formatShort(r.interest)}</dd>
            </div>
            <div>
              <dt className="text-mute">{t.total}</dt>
              <dd className="mt-1 font-semibold">{formatShort(r.total)}</dd>
            </div>
          </dl>
        </div>
        <div>
          <WhatsAppButton template="homeLoan" label={site.homeLoans.cta} variant="dark" />
          <p className="mt-4 text-[12px] leading-relaxed text-mute">{site.homeLoans.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step, onChange, display }: { label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; display: string }) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="label mb-0">{label}</label>
        <input
          type="number"
          aria-label={label}
          value={Number(value.toFixed(2))}
          min={min}
          max={max}
          step={step}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
          }}
          className="w-36 border-b border-line bg-transparent py-1 text-right font-display text-xl focus:border-teal focus:outline-none"
        />
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-4 w-full"
        style={{ background: `linear-gradient(to right, rgb(var(--c-teal)) ${pct}%, rgb(var(--c-line)) ${pct}%)` }}
      />
      <style>{`.range{-webkit-appearance:none;appearance:none;height:3px;border-radius:2px;cursor:pointer}.range::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:rgb(var(--c-stone));border:2px solid rgb(var(--c-teal));box-shadow:0 2px 6px rgba(0,0,0,.15)}.range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:rgb(var(--c-stone));border:2px solid rgb(var(--c-teal))}`}</style>
    </div>
  );
}

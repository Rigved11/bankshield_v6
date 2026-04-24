import { useState } from 'react';
import { MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { HEATMAP_DATA } from '../lib/constants';
import { formatLargeNumber, cn } from '../lib/bankshield-utils';

export const FraudHeatmap = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'fraudCount' | 'totalAmount'>('fraudCount');

  const sorted = [...HEATMAP_DATA].sort((a, b) => b[sortBy] - a[sortBy]);
  const maxFraud = Math.max(...HEATMAP_DATA.map(d => d.fraudCount));
  const totalFraud = HEATMAP_DATA.reduce((s, d) => s + d.fraudCount, 0);
  const totalAmount = HEATMAP_DATA.reduce((s, d) => s + d.totalAmount, 0);
  const selectedCity = HEATMAP_DATA.find(d => d.city === selected);

  const getColor = (count: number) => {
    const pct = count / maxFraud;
    if (pct > 0.8) return 'bg-red-600 text-white';
    if (pct > 0.6) return 'bg-orange-500 text-white';
    if (pct > 0.4) return 'bg-amber-400 text-white';
    if (pct > 0.2) return 'bg-yellow-300 text-foreground';
    return 'bg-green-100 dark:bg-green-950 text-foreground';
  };

  const getDotSize = (count: number) => {
    const pct = count / maxFraud;
    if (pct > 0.8) return 'w-16 h-16 text-xs';
    if (pct > 0.6) return 'w-14 h-14 text-xs';
    if (pct > 0.4) return 'w-12 h-12 text-xs';
    if (pct > 0.2) return 'w-10 h-10 text-xs';
    return 'w-8 h-8 text-xs';
  };

  const cityPositions: Record<string, { top: string; left: string }> = {
    'Mumbai':    { top: '60%', left: '22%' },
    'Delhi':     { top: '22%', left: '38%' },
    'Bengaluru': { top: '74%', left: '36%' },
    'Hyderabad': { top: '63%', left: '41%' },
    'Chennai':   { top: '76%', left: '46%' },
    'Pune':      { top: '60%', left: '28%' },
    'Kolkata':   { top: '40%', left: '68%' },
    'Ahmedabad': { top: '42%', left: '21%' },
    'Jaipur':    { top: '30%', left: '30%' },
    'Lucknow':   { top: '32%', left: '50%' },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Fraud Heatmap</h2>
          <p className="text-muted-foreground mt-1">UPI fraud distribution across India</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setSortBy('fraudCount')} className={cn('px-3 py-1.5 text-sm rounded-lg border transition-colors', sortBy === 'fraudCount' ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}>By Cases</button>
          <button onClick={() => setSortBy('totalAmount')} className={cn('px-3 py-1.5 text-sm rounded-lg border transition-colors', sortBy === 'totalAmount' ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-accent')}>By Amount</button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-2xl p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 mb-2" />
          <p className="text-2xl font-bold">{totalFraud.toLocaleString()}</p>
          <p className="text-sm text-red-700 dark:text-red-400">Total Fraud Cases</p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800 rounded-2xl p-4">
          <TrendingUp className="w-5 h-5 text-orange-600 mb-2" />
          <p className="text-2xl font-bold">{formatLargeNumber(totalAmount)}</p>
          <p className="text-sm text-orange-700 dark:text-orange-400">Amount at Risk</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-2xl p-4">
          <MapPin className="w-5 h-5 text-blue-600 mb-2" />
          <p className="text-2xl font-bold">{HEATMAP_DATA.length}</p>
          <p className="text-sm text-blue-700 dark:text-blue-400">Cities Monitored</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-semibold mb-4">India Fraud Distribution</h3>
          <div className="relative bg-sky-50/50 dark:bg-sky-950/20 rounded-xl overflow-hidden" style={{ paddingTop: '120%' }}>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 360" fill="none">
              <path d="M120,10 L180,10 L220,40 L250,80 L260,120 L250,160 L230,190 L200,220 L210,260 L190,300 L170,340 L150,355 L130,340 L110,300 L120,260 L100,220 L70,190 L50,160 L40,120 L50,80 L80,40 Z" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="2"/>
            </svg>
            {HEATMAP_DATA.map(city => {
              const pos = cityPositions[city.city];
              if (!pos) return null;
              const isSelected = selected === city.city;
              return (
                <button key={city.city} onClick={() => setSelected(isSelected ? null : city.city)}
                  className={cn('absolute rounded-full flex items-center justify-center font-bold transition-all shadow-lg hover:scale-110 cursor-pointer', getDotSize(city.fraudCount), getColor(city.fraudCount), isSelected && 'ring-4 ring-primary ring-offset-2 scale-125 z-10')}
                  style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -50%)' }} title={`${city.city}: ${city.fraudCount} cases`}
                >
                  {(city.fraudCount / maxFraud) > 0.4 ? city.city.slice(0, 2) : ''}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
            <span>Low</span>
            <div className="flex gap-1">{['bg-green-100','bg-yellow-300','bg-amber-400','bg-orange-500','bg-red-600'].map(c => <div key={c} className={cn('w-5 h-3 rounded',c)} />)}</div>
            <span>High</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border"><h3 className="font-semibold">City Rankings</h3></div>
          <div className="divide-y divide-border">
            {sorted.map((city, idx) => {
              const isSelected = selected === city.city;
              const pct = Math.round((city.fraudCount / maxFraud) * 100);
              return (
                <button key={city.city} onClick={() => setSelected(isSelected ? null : city.city)}
                  className={cn('w-full px-5 py-3.5 flex items-center gap-3 hover:bg-accent transition-colors text-left', isSelected && 'bg-primary/5')}>
                  <span className="text-sm font-bold text-muted-foreground w-5">#{idx+1}</span>
                  <MapPin className={cn('w-4 h-4 flex-shrink-0', idx===0?'text-red-600':idx<3?'text-orange-500':'text-muted-foreground')} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{city.city}</span>
                      <span className="text-sm font-semibold">{city.fraudCount.toLocaleString()}</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div className={cn('h-full rounded-full', pct>80?'bg-red-500':pct>60?'bg-orange-500':pct>40?'bg-amber-400':'bg-yellow-300')} style={{width:`${pct}%`}} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{formatLargeNumber(city.totalAmount)} at risk</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      {selectedCity && (
        <div className="bg-card border border-primary/30 rounded-2xl p-5 animate-fade-in-up">
          <h3 className="font-bold text-lg flex items-center gap-2"><MapPin className="w-5 h-5 text-primary" />{selectedCity.city}, {selectedCity.state}</h3>
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div><p className="text-sm text-muted-foreground">Fraud Cases</p><p className="text-xl font-bold">{selectedCity.fraudCount.toLocaleString()}</p></div>
            <div><p className="text-sm text-muted-foreground">Amount at Risk</p><p className="text-xl font-bold">{formatLargeNumber(selectedCity.totalAmount)}</p></div>
            <div><p className="text-sm text-muted-foreground">Share of Total</p><p className="text-xl font-bold">{Math.round((selectedCity.fraudCount/totalFraud)*100)}%</p></div>
          </div>
        </div>
      )}
    </div>
  );
};

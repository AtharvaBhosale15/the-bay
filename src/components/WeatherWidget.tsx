import React, { useEffect, useState } from 'react';
import { Sun, Cloud, Thermometer, Wind, Droplets, ShieldCheck, RefreshCw } from 'lucide-react';
import { WeatherInfo } from '../types';

export const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherInfo>({
    location: "Smallbone Park, Rotorua",
    temperature: 21,
    condition: "Optimal Match Conditions",
    humidity: "62%",
    wind: "12 km/h SW",
    pitchCondition: "Hard Turf, Fast Outfield",
    uvIndex: "Moderate (5)",
    rainChance: "10%",
    updatedAt: "Just now"
  });
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/weather");
      if (res.ok) {
        const data = await res.json();
        setWeather(data);
      }
    } catch (err) {
      console.warn("Weather fetch fallback");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="bg-slate-900/90 border border-orange-500/20 rounded-2xl p-4 sm:p-5 backdrop-blur-md shadow-xl text-slate-200 text-xs sm:text-sm max-w-full overflow-hidden">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 shrink-0">
            <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="font-bold text-white text-xs sm:text-sm truncate">Smallbone Park Live Conditions</h4>
            <p className="text-[10px] sm:text-[11px] text-slate-400 truncate">Devon St, Rotorua NZ</p>
          </div>
        </div>

        <button
          onClick={fetchWeather}
          disabled={loading}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer shrink-0"
          title="Refresh Pitch Conditions"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-orange-400' : ''}`} />
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-3">
        <div className="flex items-center gap-2 bg-slate-950/50 p-2 sm:p-2.5 rounded-xl border border-slate-800 min-w-0">
          <Thermometer className="w-4 h-4 text-orange-400 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] sm:text-[10px] text-slate-400 uppercase font-semibold">Temp</span>
            <span className="font-bold text-white text-xs sm:text-sm truncate block">{weather.temperature}°C</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950/50 p-2 sm:p-2.5 rounded-xl border border-slate-800 min-w-0">
          <Wind className="w-4 h-4 text-sky-400 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] sm:text-[10px] text-slate-400 uppercase font-semibold">Wind</span>
            <span className="font-bold text-white text-xs sm:text-sm truncate block">{weather.wind}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950/50 p-2 sm:p-2.5 rounded-xl border border-slate-800 min-w-0">
          <Droplets className="w-4 h-4 text-blue-400 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] sm:text-[10px] text-slate-400 uppercase font-semibold">Humidity</span>
            <span className="font-bold text-white text-xs sm:text-sm truncate block">{weather.humidity}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-950/50 p-2 sm:p-2.5 rounded-xl border border-slate-800 min-w-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] sm:text-[10px] text-slate-400 uppercase font-semibold">Pitch</span>
            <span className="font-bold text-emerald-400 truncate text-[10px] sm:text-[11px] block" title={weather.pitchCondition}>
              {weather.pitchCondition}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

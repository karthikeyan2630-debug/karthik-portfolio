export interface IndiaTimeState {
  hour: number;
  label: string;
  phase: 'day' | 'dusk' | 'night';
  lampsOn: boolean;
}

export function getIndiaTimeState(now: Date = new Date()): IndiaTimeState {
  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hour12: false,
  }).format(now);

  const timeStr = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const hour = Number.parseInt(hourStr, 10) % 24;
  const isNight = hour >= 19 || hour < 6;
  const isDusk = (hour >= 17 && hour < 19) || hour === 6;

  return {
    hour,
    label: `IST ${timeStr}`,
    phase: isNight ? 'night' : isDusk ? 'dusk' : 'day',
    lampsOn: isNight || isDusk,
  };
}

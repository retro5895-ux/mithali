export interface StatItem {
  id: string;
  label: string;
  value: string;
  highlight?: boolean;
}

export interface TimerProps {
  durationSeconds: number;
  onExpire?: () => void;
}

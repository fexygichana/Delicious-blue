
export enum Sentiment {
  Positive = 'positive',
  Neutral = 'neutral',
  Negative = 'negative',
}

export enum SleepQuality {
  Good = 'good',
  Average = 'average',
  Poor = 'poor',
}

export interface SleepData {
  duration: number;
  quality: SleepQuality;
}

export interface JournalEntry {
  id: string;
  date: Date;
  text: string;
  sentiment: Sentiment;
  sleepData: SleepData;
}

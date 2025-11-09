
import React, { useState, useEffect, useCallback } from 'react';
import { JournalEntry, SleepData, Sentiment, SleepQuality } from './types';
import { analyzeSentiment } from './services/geminiService';
import { Disclaimer } from './components/Disclaimer';
import { DailyCheckin } from './components/DailyCheckin';
import { Dashboard } from './components/Dashboard';
import { AdminAlert } from './components/AdminAlert';

const CONSECUTIVE_DAYS_TRIGGER = 3;

const App: React.FC = () => {
  const [hasAgreed, setHasAgreed] = useState<boolean>(false);
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isHandOffTriggered, setIsHandOffTriggered] = useState<boolean>(false);
  const [triggeredEntries, setTriggeredEntries] = useState<JournalEntry[]>([]);

  // In a real app, you'd persist and load entries from localStorage or a backend.
  // For this MVP, state is ephemeral.

  const checkHandOffTrigger = useCallback((entries: JournalEntry[]) => {
    if (entries.length < CONSECUTIVE_DAYS_TRIGGER) {
      return;
    }

    // Get the most recent entries and check if they meet the trigger condition
    const recentEntries = entries.slice(-CONSECUTIVE_DAYS_TRIGGER);

    const isTriggered = recentEntries.every(
      (entry) => entry.sentiment === Sentiment.Negative && entry.sleepData.quality === SleepQuality.Poor
    );

    if (isTriggered) {
      setIsHandOffTriggered(true);
      setTriggeredEntries(recentEntries);
    }
  }, []);

  const handleNewEntry = async (text: string, sleepData: SleepData) => {
    setIsLoading(true);
    const sentiment = await analyzeSentiment(text);
    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date(),
      text,
      sentiment,
      sleepData,
    };

    const updatedEntries = [...journalEntries, newEntry].sort((a, b) => a.date.getTime() - b.date.getTime());
    setJournalEntries(updatedEntries);
    checkHandOffTrigger(updatedEntries);
    setIsLoading(false);
  };
  
  if (!hasAgreed) {
    return <Disclaimer onAgree={() => setHasAgreed(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans p-4 md:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white">MindWell Correlator</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Correlating daily sentiment with sleep patterns.</p>
        </header>

        {isHandOffTriggered && <AdminAlert triggeredEntries={triggeredEntries} consecutiveDays={CONSECUTIVE_DAYS_TRIGGER} />}

        <div className="space-y-8">
          <DailyCheckin onSubmit={handleNewEntry} isLoading={isLoading} />
          <Dashboard entries={[...journalEntries].reverse()} />
        </div>
        
        <footer className="text-center mt-12 text-xs text-slate-500">
            <p>This is an MVP application and not a substitute for professional medical advice.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;

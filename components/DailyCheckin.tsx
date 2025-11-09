
import React, { useState } from 'react';
import { SleepData, SleepQuality } from '../types';

interface DailyCheckinProps {
  onSubmit: (text: string, sleepData: SleepData) => void;
  isLoading: boolean;
}

export const DailyCheckin: React.FC<DailyCheckinProps> = ({ onSubmit, isLoading }) => {
  const [journalText, setJournalText] = useState('');
  const [sleepDuration, setSleepDuration] = useState(8);
  const [sleepQuality, setSleepQuality] = useState<SleepQuality>(SleepQuality.Average);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (journalText.trim() === '') {
      alert('Please write a journal entry.');
      return;
    }
    onSubmit(journalText, { duration: sleepDuration, quality: sleepQuality });
    setJournalText('');
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg w-full">
      <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Daily Check-in</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="journal" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            How are you feeling today?
          </label>
          <textarea
            id="journal"
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
            rows={5}
            className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Write about your day, your thoughts, or your feelings..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="sleepDuration" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              How many hours did you sleep?
            </label>
            <input
              type="number"
              id="sleepDuration"
              value={sleepDuration}
              onChange={(e) => setSleepDuration(parseFloat(e.target.value))}
              className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              step="0.5"
              min="0"
              max="24"
            />
          </div>
          <div>
            <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Sleep Quality</span>
            <div className="flex space-x-4 mt-2">
              {Object.values(SleepQuality).map((quality) => (
                <label key={quality} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="sleepQuality"
                    value={quality}
                    checked={sleepQuality === quality}
                    onChange={() => setSleepQuality(quality)}
                    className="form-radio h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                  />
                  <span className="text-slate-700 dark:text-slate-300 capitalize">{quality}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-xs text-slate-500 dark:text-slate-400">
            * Future versions will integrate with wearable/phone data APIs for automatic sleep tracking.
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
             <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
             </>
          ) : 'Submit Entry'}
        </button>
      </form>
    </div>
  );
};

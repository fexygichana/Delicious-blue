
import React from 'react';
import { JournalEntry, Sentiment } from '../types';
import { PositiveIcon, NeutralIcon, NegativeIcon } from './Icons';

interface DashboardProps {
  entries: JournalEntry[];
}

const SentimentIndicator: React.FC<{ sentiment: Sentiment }> = ({ sentiment }) => {
  switch (sentiment) {
    case Sentiment.Positive:
      return <div className="flex items-center gap-2"><PositiveIcon /><span className="text-green-600 dark:text-green-400">Positive</span></div>;
    case Sentiment.Neutral:
      return <div className="flex items-center gap-2"><NeutralIcon /><span className="text-yellow-600 dark:text-yellow-400">Neutral</span></div>;
    case Sentiment.Negative:
      return <div className="flex items-center gap-2"><NegativeIcon /><span className="text-red-600 dark:text-red-400">Negative</span></div>;
    default:
      return null;
  }
};

export const Dashboard: React.FC<DashboardProps> = ({ entries }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg w-full">
      <h2 className="text-xl font-semibold mb-4 text-slate-900 dark:text-white">Your Journal History</h2>
      {entries.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-center py-8">Your journal entries will appear here.</p>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {entries.map((entry) => (
            <div key={entry.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <span className="font-semibold text-slate-800 dark:text-slate-200">{entry.date.toLocaleDateString()}</span>
                <SentimentIndicator sentiment={entry.sentiment} />
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm mb-3 line-clamp-2">"{entry.text}"</p>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Sleep: {entry.sleepData.duration} hours, Quality: <span className="capitalize">{entry.sleepData.quality}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

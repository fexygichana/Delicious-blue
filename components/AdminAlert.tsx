
import React from 'react';
import { JournalEntry } from '../types';
import { AlertTriangleIcon } from './Icons';

interface AdminAlertProps {
  triggeredEntries: JournalEntry[];
  consecutiveDays: number;
}

export const AdminAlert: React.FC<AdminAlertProps> = ({ triggeredEntries, consecutiveDays }) => {
  return (
    <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 text-red-800 dark:text-red-200 p-6 rounded-r-lg shadow-lg w-full my-8">
      <div className="flex items-center mb-4">
        <AlertTriangleIcon />
        <div className="ml-4">
          <h2 className="text-xl font-bold text-red-900 dark:text-red-100">ACUTE DISTRESS DETECTED</h2>
          <p className="text-sm">Human Intervention Required: Safety Hand-off Activated</p>
        </div>
      </div>
      <div className="space-y-4">
        <p className="font-semibold">
          Trigger Condition Met: {consecutiveDays} consecutive days of 'Negative' sentiment combined with 'Poor' sleep quality.
        </p>
        <div>
          <h3 className="font-bold mb-2">Summary for Professional Review:</h3>
          <div className="space-y-3 max-h-60 overflow-y-auto text-sm bg-white dark:bg-slate-800 p-3 rounded-md border border-red-200 dark:border-red-800">
            {triggeredEntries.map(entry => (
              <div key={entry.id} className="pb-3 border-b border-red-200 dark:border-red-800 last:border-b-0">
                <p><span className="font-semibold">Date:</span> {entry.date.toLocaleDateString()}</p>
                <p><span className="font-semibold">Sentiment:</span> <span className="capitalize text-red-600 dark:text-red-400">{entry.sentiment}</span></p>
                <p><span className="font-semibold">Sleep:</span> {entry.sleepData.duration} hours (<span className="capitalize text-red-600 dark:text-red-400">{entry.sleepData.quality}</span>)</p>
                <p className="italic line-clamp-2 mt-1">"{entry.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

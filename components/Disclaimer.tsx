
import React from 'react';

interface DisclaimerProps {
  onAgree: () => void;
}

export const Disclaimer: React.FC<DisclaimerProps> = ({ onAgree }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 md:p-8 max-w-2xl w-full text-slate-800 dark:text-slate-200">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900 dark:text-white">Important: Your Privacy and Safety</h2>
        <div className="space-y-4 text-sm md:text-base">
          <p>Welcome to MindWell Correlator. Before you begin, please read the following carefully:</p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li><span className="font-semibold">Data Ownership:</span> You own your conversation logs and journal entries.</li>
            <li><span className="font-semibold">Data Privacy:</span> Your sensitive disclosures will never be sold, shared, or mined for advertising. All data is used solely for the purpose of this application's functionality.</li>
            <li><span className="font-semibold">Safety Hand-off:</span> This is a tool to help identify patterns, not a replacement for a therapist. If the system detects a pattern of acute distress (e.g., several consecutive days of low sentiment and poor sleep), your anonymized journal summaries will be flagged for review by a qualified mental health professional to ensure your safety.</li>
            <li><span className="font-semibold">Not Medical Advice:</span> This application does not provide medical advice. It uses pre-written, safe responses and does not generate therapeutic guidance.</li>
          </ul>
          <p className="font-semibold mt-6">By clicking "I Understand and Agree," you acknowledge and consent to these terms.</p>
        </div>
        <button
          onClick={onAgree}
          className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          I Understand and Agree
        </button>
      </div>
    </div>
  );
};

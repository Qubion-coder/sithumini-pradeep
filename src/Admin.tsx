import React, { useState } from 'react';
import { INVITATION } from './App';

export default function Admin() {
  const [prefix, setPrefix] = useState('Mr.');
  const [name, setName] = useState('');
  const [inviteType, setInviteType] = useState('family');
  const [generatedLink, setGeneratedLink] = useState('');

  const handleGenerate = () => {
    if (!name.trim()) return;
    const url = new URL(window.location.origin);
    url.searchParams.set('prefix', prefix);
    url.searchParams.set('name', name);
    url.searchParams.set('inviteType', inviteType);
    setGeneratedLink(url.toString());
  };

  const getFullMessage = () => {
    return `ආදරණීය ${prefix} ${name} ❤️\n\nඅපේ මගුල් ගෙදර ඇවිත් යන්න ඔයත් එන්න... 💍✨\n\n💌 අපේ ආරාධනා පත්‍රය මෙතැනින් බලන්න:\n${generatedLink}\n\n❤️ ${INVITATION.couple.groom} සහ ${INVITATION.couple.bride}`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('Link copied to clipboard!');
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(getFullMessage());
    alert('Full message copied to clipboard!');
  };

  return (
    <div className="h-[100dvh] w-full overflow-y-auto bg-slate-50 py-10 px-4 sm:px-6 font-sans">
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl w-full max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Link Generator</h1>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Prefix</label>
            <select
              value={prefix}
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-theme-500 focus:border-theme-500 outline-none"
            >
              <option value="Mr.">Mr.</option>
              <option value="Mrs.">Mrs.</option>
              <option value="Miss">Miss</option>
              <option value="Mr. & Mrs.">Mr. & Mrs.</option>
              <option value="Family">Family</option>
              <option value="Dear">Dear</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Guest Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sanjaya"
              className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-theme-500 focus:border-theme-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Invite Type</label>
            <select
              value={inviteType}
              onChange={(e) => setInviteType(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-theme-500 focus:border-theme-500 outline-none"
            >
              <option value="single">Single (ඔබට)</option>
              <option value="couple">Couple (ඔබ දෙපලට)</option>
              <option value="family">Family (ඔබ සැමට)</option>
            </select>
          </div>

          <button
            onClick={handleGenerate}
            className="w-full bg-theme-500 text-white font-bold py-3 rounded-lg mt-2 hover:bg-theme-600 transition-colors"
          >
            Generate Link
          </button>

          {generatedLink && (
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-sm font-semibold text-slate-700 mb-2">Generated Link:</p>
                <p className="text-sm text-slate-600 break-all">{generatedLink}</p>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
                <p className="text-sm font-semibold text-slate-700 mb-2">Message Preview:</p>
                <pre className="text-xs text-slate-600 whitespace-pre-wrap font-sans">{getFullMessage()}</pre>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 bg-slate-800 text-white font-medium py-2 rounded-lg hover:bg-slate-900 transition-colors text-sm"
                >
                  Copy Link Only
                </button>
                <button
                  onClick={handleCopyMessage}
                  className="flex-1 bg-theme-500 text-white font-medium py-2 rounded-lg hover:bg-theme-600 transition-colors text-sm"
                >
                  Copy Full Message
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

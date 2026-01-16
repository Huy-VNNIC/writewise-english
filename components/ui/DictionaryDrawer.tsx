"use client";

import { useState } from "react";

interface DictionaryEntry {
  id: string;
  term: string;
  pos: string;
  meaningVi: string;
  exampleEn: string;
}

interface DictionaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DictionaryEntry[];
  onAddToVocab?: (entry: DictionaryEntry) => void;
}

export default function DictionaryDrawer({
  isOpen,
  onClose,
  entries,
  onAddToVocab,
}: DictionaryDrawerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filteredEntries = entries.filter(
    (entry) =>
      entry.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.meaningVi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToVocab = (entry: DictionaryEntry) => {
    if (onAddToVocab) {
      onAddToVocab(entry);
      setAddedIds((prev) => new Set([...prev, entry.id]));
    }
  };

  const getPosColor = (pos: string) => {
    switch (pos.toLowerCase()) {
      case "noun":
      case "n":
        return "bg-blue-500/20 text-blue-400";
      case "verb":
      case "v":
        return "bg-green-500/20 text-green-400";
      case "adj":
      case "adjective":
        return "bg-purple-500/20 text-purple-400";
      case "adv":
      case "adverb":
        return "bg-orange-500/20 text-orange-400";
      case "phrase":
        return "bg-pink-500/20 text-pink-400";
      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-full max-w-md bg-gradient-to-b from-gray-800 to-gray-900 shadow-2xl z-50 overflow-hidden flex flex-col animate-slide-in">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-800/80 backdrop-blur border-b border-gray-700/50">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">📚</span>
              </div>
              <h2 className="text-xl font-bold text-white">Dictionary</h2>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700/50 hover:bg-gray-600 text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-700/50 text-white rounded-xl pl-12 pr-4 py-3 border border-gray-600/50 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 focus:outline-none transition-all placeholder:text-gray-500"
            />
          </div>
        </div>

        {/* Entries */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {filteredEntries.length === 0 ? (
            <div className="text-center text-gray-400 py-10">
              <span className="text-4xl block mb-3">🔍</span>
              <p>No words found</p>
            </div>
          ) : (
            filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-gray-800/60 hover:bg-gray-800 rounded-xl p-4 border border-gray-700/50 hover:border-gray-600/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-semibold text-lg">
                      {entry.term}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${getPosColor(
                        entry.pos
                      )}`}
                    >
                      {entry.pos}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddToVocab(entry)}
                    disabled={addedIds.has(entry.id)}
                    className={`text-xs px-3 py-1 rounded-full transition-all ${
                      addedIds.has(entry.id)
                        ? "bg-green-500/20 text-green-400 cursor-default"
                        : "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {addedIds.has(entry.id) ? "✓ Added" : "+ Add"}
                  </button>
                </div>
                <p className="text-gray-300 text-sm mb-2">{entry.meaningVi}</p>
                <p className="text-gray-500 text-xs italic border-l-2 border-gray-600 pl-3">
                  "{entry.exampleEn}"
                </p>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-800/80 border-t border-gray-700/50">
          <p className="text-gray-500 text-sm text-center">
            {filteredEntries.length} words available
          </p>
        </div>
      </div>
    </>
  );
}

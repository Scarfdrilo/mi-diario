"use client";

import { useState, useEffect } from "react";

interface DiaryEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
  createdAt: number;
}

const moods = [
  { emoji: "😊", label: "Feliz" },
  { emoji: "😌", label: "Tranquilo" },
  { emoji: "😔", label: "Triste" },
  { emoji: "😤", label: "Enojado" },
  { emoji: "🤔", label: "Pensativo" },
  { emoji: "😴", label: "Cansado" },
  { emoji: "🥳", label: "Emocionado" },
  { emoji: "😰", label: "Ansioso" },
];

export default function Home() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<DiaryEntry | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedMood, setSelectedMood] = useState("😊");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("mi-diario-entries");
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  }, []);

  const saveEntries = (newEntries: DiaryEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem("mi-diario-entries", JSON.stringify(newEntries));
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) return;

    const newEntry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("es-MX", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      title: title.trim(),
      content: content.trim(),
      mood: selectedMood,
      createdAt: Date.now(),
    };

    saveEntries([newEntry, ...entries]);
    setTitle("");
    setContent("");
    setSelectedMood("😊");
    setIsWriting(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("¿Estás seguro de que quieres eliminar esta entrada?")) {
      saveEntries(entries.filter((e) => e.id !== id));
      setSelectedEntry(null);
    }
  };

  const filteredEntries = entries.filter(
    (entry) =>
      entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            📔 Mi Diario
          </h1>
          <button
            onClick={() => {
              setIsWriting(true);
              setSelectedEntry(null);
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span>✏️</span> Nueva entrada
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Modal de escritura */}
        {isWriting && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">
                    ¿Cómo estuvo tu día? ✨
                  </h2>
                  <button
                    onClick={() => setIsWriting(false)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Selector de mood */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    ¿Cómo te sientes?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {moods.map((mood) => (
                      <button
                        key={mood.emoji}
                        onClick={() => setSelectedMood(mood.emoji)}
                        className={`px-3 py-2 rounded-full text-sm transition-all ${
                          selectedMood === mood.emoji
                            ? "bg-purple-100 ring-2 ring-purple-400 scale-110"
                            : "bg-gray-100 hover:bg-gray-200"
                        }`}
                      >
                        {mood.emoji} {mood.label}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Título de hoy..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none mb-4 text-lg"
                />

                <textarea
                  placeholder="Escribe todo lo que pasó hoy... tus pensamientos, sentimientos, lo bueno y lo malo. Este es tu espacio seguro 💜"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none resize-none"
                />

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setIsWriting(false)}
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    disabled={!title.trim() || !content.trim()}
                    className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Guardar entrada 💾
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal de lectura */}
        {selectedEntry && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-4xl mb-2 block">
                      {selectedEntry.mood}
                    </span>
                    <p className="text-sm text-gray-500">{selectedEntry.date}</p>
                  </div>
                  <button
                    onClick={() => setSelectedEntry(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  {selectedEntry.title}
                </h2>

                <div className="prose prose-purple max-w-none">
                  <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
                    {selectedEntry.content}
                  </p>
                </div>

                <div className="flex gap-3 mt-8 pt-6 border-t">
                  <button
                    onClick={() => setSelectedEntry(null)}
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Cerrar
                  </button>
                  <button
                    onClick={() => handleDelete(selectedEntry.id)}
                    className="px-4 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Buscador */}
        {entries.length > 0 && (
          <div className="mb-6">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
              <input
                type="text"
                placeholder="Buscar en tu diario..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-purple-100 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
              />
            </div>
          </div>
        )}

        {/* Lista de entradas */}
        {filteredEntries.length > 0 ? (
          <div className="grid gap-4">
            {filteredEntries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => setSelectedEntry(entry)}
                className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all text-left border border-purple-50 hover:border-purple-200 group"
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {entry.mood}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-purple-500 font-medium mb-1">
                      {entry.date}
                    </p>
                    <h3 className="font-semibold text-gray-800 mb-1 truncate">
                      {entry.title}
                    </h3>
                    <p className="text-gray-500 text-sm line-clamp-2">
                      {entry.content}
                    </p>
                  </div>
                  <span className="text-gray-300 group-hover:text-purple-400 transition-colors">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : entries.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">
              Tu diario está vacío
            </h2>
            <p className="text-gray-500 mb-6">
              Empieza a escribir tus pensamientos y recuerdos
            </p>
            <button
              onClick={() => setIsWriting(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all"
            >
              ✏️ Escribir mi primera entrada
            </button>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-500">
              No encontré entradas con &quot;{searchTerm}&quot;
            </p>
          </div>
        )}

        {/* Stats */}
        {entries.length > 0 && (
          <div className="mt-8 p-4 bg-white/50 rounded-xl text-center">
            <p className="text-gray-500 text-sm">
              📊 Tienes <span className="font-bold text-purple-600">{entries.length}</span> {entries.length === 1 ? "entrada" : "entradas"} en tu diario
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

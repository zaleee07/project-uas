import React, { useState } from 'react';
import { FIRESTORE_COLLECTIONS } from '../data/firestoreData';
import { Database, Search, ShieldAlert } from 'lucide-react';

export default function FirestoreExplorer() {
  const [selectedName, setSelectedName] = useState('shipments');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCollection = FIRESTORE_COLLECTIONS.find(
    (collection) => collection.name === selectedName
  ) || FIRESTORE_COLLECTIONS[0];
  const filteredCollections = FIRESTORE_COLLECTIONS.filter((collection) => {
    const queryText = searchQuery.trim().toLowerCase();
    return !queryText
      || collection.name.toLowerCase().includes(queryText)
      || collection.fields.some((field) => (
        field.name.toLowerCase().includes(queryText)
        || field.notes.toLowerCase().includes(queryText)
      ));
  });

  return (
    <div className="space-y-6 pb-16">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-indigo-300">Cloud Firestore</span>
            <h2 className="mt-1 flex items-center gap-2 text-2xl font-black text-white">
              <Database className="h-6 w-6 text-indigo-400" />
              CargoTrace Firestore Data Model
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Firestore menyimpan data sebagai dokumen di dalam koleksi, bukan tabel dan foreign key.
            </p>
          </div>
          <label className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Cari koleksi atau field..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <aside className="space-y-2 lg:col-span-4">
          <div className="mb-2 flex items-center justify-between px-1 text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Koleksi</span>
            <span>{filteredCollections.length} / {FIRESTORE_COLLECTIONS.length}</span>
          </div>
          {filteredCollections.map((collection) => (
            <button
              key={collection.name}
              type="button"
              onClick={() => setSelectedName(collection.name)}
              className={`w-full rounded-xl border p-3.5 text-left transition ${
                selectedName === collection.name
                  ? 'border-indigo-500 bg-indigo-950/70 ring-1 ring-indigo-500/50'
                  : 'border-slate-800 bg-slate-900/80 hover:border-slate-700 hover:bg-slate-800/60'
              }`}
            >
              <span className="flex items-center gap-2 font-mono text-xs font-bold text-white">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: collection.color }} />
                {collection.name}
              </span>
              <span className="mt-1 block text-[11px] text-slate-400">{collection.purpose}</span>
            </button>
          ))}
          {filteredCollections.length === 0 && (
            <p className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-xs text-slate-400">
              Tidak ada koleksi yang cocok dengan pencarian.
            </p>
          )}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 text-xs text-slate-300">
            <span className="mb-2 flex items-center gap-1.5 font-bold text-amber-400">
              <ShieldAlert className="h-4 w-4" />
              Aturan akses
            </span>
            <p className="text-[11px] text-slate-400">
              Firebase Authentication mengenali pengguna. Firestore Security Rules memeriksa role dan kepemilikan dokumen sebelum data dibaca atau diubah.
            </p>
          </div>
        </aside>

        <section className="space-y-5 lg:col-span-8">
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <div className="border-b border-slate-800 pb-4">
              <span className="text-[10px] font-bold uppercase text-indigo-300">Collection</span>
              <h3 className="mt-1 font-mono text-xl font-bold text-white">{activeCollection.name}</h3>
              <p className="mt-1 text-xs text-slate-400">{activeCollection.purpose}</p>
              <p className="mt-2 text-xs text-indigo-200">
                <strong>Document ID:</strong> {activeCollection.documentId}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                    <th className="px-3 py-2.5">Field</th>
                    <th className="px-3 py-2.5">Tipe</th>
                    <th className="px-3 py-2.5">Kegunaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {activeCollection.fields.map((field) => (
                    <tr key={field.name} className="hover:bg-slate-800/40">
                      <td className="px-3 py-2.5 font-mono font-bold text-white">{field.name}</td>
                      <td className="px-3 py-2.5 font-mono text-indigo-300">{field.type}</td>
                      <td className="px-3 py-2.5 text-slate-300">{field.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl border border-cyan-900/70 bg-cyan-950/30 p-3 text-xs text-cyan-100">
              <strong>Keamanan:</strong> {activeCollection.access}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Contoh dokumen JSON
            </h4>
            <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-relaxed text-emerald-300">
              <code>{JSON.stringify(activeCollection.example, null, 2)}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ERD_DATA } from '../data/erdData';
import { 
  Database, 
  Key, 
  Link2, 
  Search, 
  Info, 
  Code, 
  Check, 
  Copy, 
  Layers, 
  FileText,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

export default function ErdExplorer() {
  const [selectedTable, setSelectedTable] = useState('shipments');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const activeTable = ERD_DATA.find((t) => t.table === selectedTable) || ERD_DATA[0];

  // Filtered tables based on search
  const filteredTables = ERD_DATA.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const tableMatch = t.table.toLowerCase().includes(q);
    const fieldMatch = t.fields.some((f) => f.name.toLowerCase().includes(q) || f.notes.toLowerCase().includes(q));
    return tableMatch || fieldMatch;
  });

  // Generate Laravel Migration snippet for active table
  const generateMigrationCode = (tableData) => {
    let lines = [
      `Schema::create('${tableData.table}', function (Blueprint $table) {`,
      `    $table->id();`
    ];

    tableData.fields.forEach((f) => {
      if (f.name === 'id') return;
      if (f.name.includes('created_at')) {
        lines.push(`    $table->timestamps();`);
        return;
      }

      if (f.key.startsWith('FK')) {
        const parts = f.key.split('->');
        const target = parts[1] ? parts[1].trim().split('.')[0] : 'target_table';
        lines.push(`    $table->foreignId('${f.name}')->constrained('${target}')->cascadeOnDelete();`);
      } else if (f.type.startsWith('VARCHAR')) {
        const unique = f.key === 'UNIQUE' ? '->unique()' : '';
        lines.push(`    $table->string('${f.name}')${unique};`);
      } else if (f.type.startsWith('ENUM')) {
        lines.push(`    $table->enum('${f.name}', [...]);`);
      } else if (f.type.startsWith('DECIMAL')) {
        lines.push(`    $table->decimal('${f.name}', 10, 2);`);
      } else if (f.type === 'INT') {
        lines.push(`    $table->integer('${f.name}');`);
      } else if (f.type === 'BOOLEAN') {
        lines.push(`    $table->boolean('${f.name}')->default(false);`);
      } else if (f.type === 'DATETIME') {
        lines.push(`    $table->dateTime('${f.name}')->nullable();`);
      } else if (f.type === 'TEXT') {
        lines.push(`    $table->text('${f.name}')->nullable();`);
      } else if (f.type === 'JSON') {
        lines.push(`    $table->json('${f.name}')->nullable();`);
      } else {
        lines.push(`    $table->string('${f.name}');`);
      }
    });

    lines.push(`});`);
    return lines.join('\n');
  };

  const handleCopyCode = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              Database Architecture
            </span>
            <span className="text-xs text-slate-400">Core Relational Data Schema</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Database className="w-6 h-6 text-indigo-400" />
            CargoTrace 9-Table ERD Explorer
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Interactive relational dictionary, foreign key constraints, cardinality mapping, and Laravel migration code generators.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search table or column name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Main Grid: Sidebar Tables + Table Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Sidebar: 9 Table Pills (4 cols) */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between px-1 mb-2">
            <span>Database Tables</span>
            <span>{filteredTables.length} / 9</span>
          </div>

          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredTables.map((t) => {
              const isSelected = selectedTable === t.table;
              return (
                <div
                  key={t.table}
                  onClick={() => setSelectedTable(t.table)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-indigo-950/70 border-indigo-500 ring-1 ring-indigo-500/50 shadow-md'
                      : 'bg-slate-900/80 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                      <span className="font-mono font-bold text-xs text-white">{t.table}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{t.purpose}</p>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-800/80 px-1.5 py-0.5 rounded shrink-0">
                    {t.fields.length} cols
                  </span>
                </div>
              );
            })}
          </div>

          {/* Guidelines Callout */}
          <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl text-xs space-y-2 text-slate-300">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" />
              Core Schema Engineering Standards:
            </span>
            <ul className="space-y-1 text-[11px] text-slate-400">
              <li>• Foreign keys must use matching unsigned integer datatypes with cascading rules.</li>
              <li>• Columns `shipment_number` and `user.email` require enforced Unique Indexes.</li>
              <li>• Append-only tracking events enforce chronological milestone integrity.</li>
            </ul>
          </div>
        </div>

        {/* Right Content Area: Active Table Schema & Relationships (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Table Card Detail */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: activeTable.color }}>
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold text-white flex items-center gap-2">
                    {activeTable.table}
                    <span className="text-xs font-normal text-slate-400">({activeTable.fields.length} Columns)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{activeTable.purpose}</p>
                </div>
              </div>

              <button
                onClick={() => handleCopyCode(generateMigrationCode(activeTable))}
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer self-start sm:self-auto"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied!' : 'Copy Migration'}</span>
              </button>
            </div>

            {/* Cardinality Note */}
            <div className="bg-indigo-950/40 border border-indigo-800/40 p-3 rounded-xl text-xs text-indigo-200 flex items-start gap-2">
              <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Cardinality & Business Semantics: </span>
                <span>{activeTable.cardinality}</span>
              </div>
            </div>

            {/* Columns Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                    <th className="py-2.5 px-3">Column (Field)</th>
                    <th className="py-2.5 px-3">Datatype</th>
                    <th className="py-2.5 px-3">Key / Index</th>
                    <th className="py-2.5 px-3">Description & Constraints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {activeTable.fields.map((field, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition">
                      <td className="py-2.5 px-3 font-bold text-white flex items-center gap-1.5">
                        {field.key === 'PK' ? (
                          <Key className="w-3 h-3 text-amber-400 shrink-0" />
                        ) : field.key.startsWith('FK') ? (
                          <Link2 className="w-3 h-3 text-cyan-400 shrink-0" />
                        ) : null}
                        <span>{field.name}</span>
                      </td>
                      <td className="py-2.5 px-3 text-indigo-300 font-mono text-[11px]">
                        {field.type}
                      </td>
                      <td className="py-2.5 px-3">
                        {field.key ? (
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                            field.key === 'PK' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                            field.key.startsWith('FK') ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                            field.key === 'UNIQUE' ? 'bg-purple-950 text-purple-300 border-purple-800' :
                            'bg-slate-800 text-slate-400 border-slate-700'
                          }`}>
                            {field.key}
                          </span>
                        ) : (
                          <span className="text-slate-600">-</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 font-sans text-xs">
                        {field.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Eloquent Relationships Section */}
            {activeTable.relations && activeTable.relations.length > 0 && (
              <div className="pt-4 border-t border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3 flex items-center gap-1.5">
                  <Link2 className="w-4 h-4 text-cyan-400" />
                  Laravel Eloquent Model Relationships
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {activeTable.relations.map((rel, ri) => (
                    <div key={ri} className="bg-slate-800/60 border border-slate-700/60 p-3 rounded-xl text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-cyan-300">{rel.type}()</span>
                        <span className="font-mono text-[10px] text-slate-400">➔ {rel.target}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans leading-tight">{rel.desc}</p>
                      <div className="text-[10px] font-mono text-slate-500 pt-1">
                        fk: {rel.foreignKey}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Laravel Migration Code Preview */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Code className="w-4 h-4 text-emerald-400" />
                Preview Laravel Migration: database/migrations/create_{activeTable.table}_table.php
              </span>
            </div>
            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{generateMigrationCode(activeTable)}</code>
            </pre>
          </div>

        </div>
      </div>
    </div>
  );
}

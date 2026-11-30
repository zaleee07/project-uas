import React, { useState } from 'react';
import { API_ENDPOINTS } from '../data/apiData';
import { 
  Code2, 
  Send, 
  Copy, 
  Check, 
  Download, 
  Lock, 
  Unlock, 
  Layers, 
  Search, 
  ShieldAlert,
  Server,
  FileJson
} from 'lucide-react';

export default function ApiExplorer() {
  const [selectedEndpointId, setSelectedEndpointId] = useState('shipment-list');
  const [activeGroup, setActiveGroup] = useState('ALL');
  const [copiedCurl, setCopiedCurl] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedResponse, setSimulatedResponse] = useState(null);
  const [responseStatusChoice, setResponseStatusChoice] = useState('200'); // '200', '401', '403', '422'

  // Flatten all endpoints
  const allEndpoints = API_ENDPOINTS.flatMap((g) => g.items);
  const activeEndpoint = allEndpoints.find((e) => e.id === selectedEndpointId) || allEndpoints[0];

  // Filtered by group
  const displayedGroups = activeGroup === 'ALL' 
    ? API_ENDPOINTS 
    : API_ENDPOINTS.filter((g) => g.group === activeGroup);

  // Generate cURL command
  const generateCurl = (ep) => {
    let curl = `curl -X ${ep.method} "https://cargotrace-api.demo.com${ep.path}${ep.queryParams || ''}" \\\n`;
    if (ep.auth.includes('Token')) {
      curl += `  -H "Authorization: Bearer 1|SanctumSecretToken..." \\\n`;
    }
    curl += `  -H "Accept: application/json"`;
    if (ep.requestBody) {
      curl += ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(ep.requestBody, null, 2)}'`;
    }
    return curl;
  };

  const handleCopyCurl = () => {
    navigator.clipboard.writeText(generateCurl(activeEndpoint));
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  // Simulate Request
  const handleSimulateRequest = () => {
    setIsSimulating(true);
    setSimulatedResponse(null);

    setTimeout(() => {
      let status = activeEndpoint.responseCode || 200;
      let body = activeEndpoint.responseBody;

      if (responseStatusChoice === '401') {
        status = 401;
        body = {
          success: false,
          message: "Unauthenticated. Invalid or expired Sanctum Bearer token."
        };
      } else if (responseStatusChoice === '403') {
        status = 403;
        body = {
          success: false,
          message: "Unauthorized action. Customer cannot inspect or modify other customers' shipments (Authorization Policy Rule)."
        };
      } else if (responseStatusChoice === '422') {
        status = 422;
        body = {
          success: false,
          message: "The given data was invalid.",
          errors: {
            status: ["The selected status is invalid according to the state machine transition rules."],
            event_time: ["The event_time must not be in the future."]
          }
        };
      }

      setSimulatedResponse({
        status,
        latencyMs: Math.floor(Math.random() * 80) + 45,
        body
      });
      setIsSimulating(false);
    }, 400);
  };

  // Export Postman Collection JSON
  const handleExportPostman = () => {
    const postmanJson = {
      info: {
        name: "CargoTrace REST API - Group C Maritime Corridor",
        description: "Official Postman Collection for CargoTrace REST API & Sanctum Authentication",
        schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
      },
      item: API_ENDPOINTS.map((g) => ({
        name: g.group,
        item: g.items.map((it) => ({
          name: it.title,
          request: {
            method: it.method.split('/')[0],
            header: [
              { key: "Accept", value: "application/json" },
              { key: "Content-Type", value: "application/json" }
            ],
            url: {
              raw: `{{base_url}}${it.path}`,
              host: ["{{base_url}}"],
              path: it.path.replace(/^\//, '').split('/')
            }
          }
        }))
      }))
    };

    const blob = new Blob([JSON.stringify(postmanJson, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cargotrace_postman_collection.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              RESTful API Specifications
            </span>
            <span className="text-xs text-slate-400">14+ Core Endpoints • Sanctum Authentication</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Code2 className="w-6 h-6 text-cyan-400" />
            CargoTrace REST API Documentation & Playground
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Uniform JSON contract, Laravel Sanctum Bearer tokens, HTTP status semantics, and server-side authorization enforcement.
          </p>
        </div>

        <button
          onClick={handleExportPostman}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-lg shadow-cyan-500/20 cursor-pointer self-start md:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Postman Collection (.json)</span>
        </button>
      </div>

      {/* Main Grid: Endpoints List + Tester Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Endpoints Menu (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          
          {/* Group Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['ALL', 'Authentication', 'Shipments Management', 'Related Resources & Exceptions'].map((grp) => (
              <button
                key={grp}
                onClick={() => setActiveGroup(grp)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  activeGroup === grp
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {grp === 'ALL' ? 'All Groups' : grp.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Endpoints List */}
          <div className="space-y-4 max-h-[580px] overflow-y-auto pr-1">
            {displayedGroups.map((group, gi) => (
              <div key={gi} className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                  {group.group}
                </span>

                <div className="space-y-1.5">
                  {group.items.map((ep) => {
                    const isSelected = selectedEndpointId === ep.id;
                    const method = ep.method.split('/')[0];
                    return (
                      <div
                        key={ep.id}
                        onClick={() => {
                          setSelectedEndpointId(ep.id);
                          setSimulatedResponse(null);
                        }}
                        className={`p-3 rounded-xl border cursor-pointer transition flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-cyan-950/60 border-cyan-500 ring-1 ring-cyan-500/50 shadow-md'
                            : 'bg-slate-900/80 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                            method === 'GET' ? 'bg-blue-950 text-blue-300 border-blue-800' :
                            method === 'POST' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                            method.includes('PUT') || method.includes('PATCH') ? 'bg-amber-950 text-amber-300 border-amber-800' :
                            'bg-red-950 text-red-300 border-red-800'
                          }`}>
                            {ep.method}
                          </span>
                          <span className="font-mono text-xs text-white truncate">{ep.path}</span>
                        </div>

                        <span className="text-[10px] text-slate-500 shrink-0 font-sans">
                          {ep.auth === 'None' ? <Unlock className="w-3 h-3 text-slate-500" /> : <Lock className="w-3 h-3 text-cyan-400" />}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Endpoint Tester & JSON Viewer (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            
            {/* Active Endpoint Header */}
            <div className="space-y-2 border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">{activeEndpoint.title}</span>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2 py-0.5 rounded">
                  Auth: {activeEndpoint.auth}
                </span>
              </div>

              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 font-mono text-xs">
                <span className="font-bold text-cyan-400">{activeEndpoint.method}</span>
                <span className="text-slate-200">{activeEndpoint.path}</span>
                {activeEndpoint.queryParams && (
                  <span className="text-slate-500">{activeEndpoint.queryParams}</span>
                )}
              </div>

              <p className="text-xs text-slate-400">{activeEndpoint.desc}</p>
            </div>

            {/* Test Simulation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-800/40 p-3 rounded-xl border border-slate-700/60">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-300 font-semibold">Simulate Response:</span>
                <select
                  value={responseStatusChoice}
                  onChange={(e) => setResponseStatusChoice(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1"
                >
                  <option value="200">200 / 201 OK (Success)</option>
                  <option value="401">401 Unauthenticated</option>
                  <option value="403">403 Forbidden (Auth Policy)</option>
                  <option value="422">422 Validation Error</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCurl}
                  className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                >
                  {copiedCurl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCurl ? 'Copied' : 'cURL'}</span>
                </button>

                <button
                  onClick={handleSimulateRequest}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition shadow-md shadow-cyan-500/20 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSimulating ? 'Sending...' : 'Send Request'}</span>
                </button>
              </div>
            </div>

            {/* Request Body Payload (if available) */}
            {activeEndpoint.requestBody && (
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Request Body Payload (JSON)
                </span>
                <pre className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 overflow-x-auto max-h-40">
                  <code>{JSON.stringify(activeEndpoint.requestBody, null, 2)}</code>
                </pre>
              </div>
            )}

            {/* Response Output */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Response Output
                </span>
                {simulatedResponse && (
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      simulatedResponse.status >= 200 && simulatedResponse.status < 300
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : simulatedResponse.status === 401 || simulatedResponse.status === 403
                        ? 'bg-amber-950 text-amber-300 border border-amber-800'
                        : 'bg-red-950 text-red-300 border border-red-800'
                    }`}>
                      Status: {simulatedResponse.status}
                    </span>
                    <span className="text-slate-500">{simulatedResponse.latencyMs} ms</span>
                  </div>
                )}
              </div>

              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto max-h-72">
                <code>
                  {simulatedResponse 
                    ? JSON.stringify(simulatedResponse.body, null, 2)
                    : JSON.stringify(activeEndpoint.responseBody, null, 2)}
                </code>
              </pre>
            </div>

            {/* API Contract & Security Principles */}
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <span className="text-slate-300 font-bold block">Production API Contract Principles:</span>
              <p>• Error responses must never leak raw SQL stack traces or environment variables in production.</p>
              <p>• Endpoints verify authorization via Laravel Policies / FormRequests before executing controller logic.</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

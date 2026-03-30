"use client";
import { useState } from "react";

const GRANT_TYPES = ["Federal (NSF, NIH, DOE, etc.)", "Foundation (Ford, Gates, Kellogg)", "Corporate Grant", "State Government", "Local Government"];
const ORG_TYPES = ["501(c)(3) Nonprofit", "University / Research Institution", "Government Agency", "Tribal Organization", "Healthcare Organization", "K-12 School District"];
const FOCUS_AREAS = ["Education", "Health & Human Services", "Environment / Conservation", "Economic Development", "Arts & Culture", "Workforce Development", "Housing", "Research & Science"];
const INDIRECT_OPTIONS = ["MTDC (Modified Total Direct Costs)", "De Minimis 10%", "Negotiated Indirect Cost Rate (NICRA)", "None (no indirect costs)"];

export default function GrantBudgetPage() {
  const [grantName, setGrantName] = useState("");
  const [fundingAmount, setFundingAmount] = useState("");
  const [grantType, setGrantType] = useState("Federal (NSF, NIH, DOE, etc.)");
  const [organizationType, setOrganizationType] = useState("501(c)(3) Nonprofit");
  const [projectDuration, setProjectDuration] = useState("12 months");
  const [focusArea, setFocusArea] = useState("Education");
  const [year, setYear] = useState("2025");
  const [personnel, setPersonnel] = useState("");
  const [equipment, setEquipment] = useState("");
  const [supplies, setSupplies] = useState("");
  const [travel, setTravel] = useState("");
  const [subcontracts, setSubcontracts] = useState("");
  const [indirectCosts, setIndirectCosts] = useState("De Minimis 10%");
  const [costShare, setCostShare] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grantName, fundingAmount, grantType, organizationType, projectDuration, focusArea, year, personnel, equipment, supplies, travel, subcontracts, indirectCosts, costShare }),
      });
      const data = await res.json();
      setOutput(data.output || "No output generated.");
    } catch { setOutput("Error generating grant budget."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(45deg, 70%, 55%)" }}>AI Grant Budget Builder</h1>
          <p className="text-gray-400">Build grant budgets and financial justifications for funding applications</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Grant Overview</h2>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Grant / RFP Name</label>
                  <input value={grantName} onChange={(e) => setGrantName(e.target.value)} placeholder="Community Education Initiative 2026" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Funding Amount ($)</label>
                  <input type="number" value={fundingAmount} onChange={(e) => setFundingAmount(e.target.value)} placeholder="250000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Year</label>
                  <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {["2026","2025","2024"].map((y) => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Grant Type</label>
                  <select value={grantType} onChange={(e) => setGrantType(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {GRANT_TYPES.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Org Type</label>
                  <select value={organizationType} onChange={(e) => setOrganizationType(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {ORG_TYPES.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Project Duration</label>
                  <select value={projectDuration} onChange={(e) => setProjectDuration(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {["6 months","12 months","18 months","24 months","36 months","5 years"].map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Focus Area</label>
                  <select value={focusArea} onChange={(e) => setFocusArea(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {FOCUS_AREAS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-200 mb-3">Budget Categories</h2>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Personnel & Fringe ($)", value: personnel, setter: setPersonnel, placeholder: "120000" },
                  { label: "Equipment >$5K ($)", value: equipment, setter: setEquipment, placeholder: "15000" },
                  { label: "Supplies & Materials ($)", value: supplies, setter: setSupplies, placeholder: "8000" },
                  { label: "Travel ($)", value: travel, setter: setTravel, placeholder: "5000" },
                  { label: "Subcontracts ($)", value: subcontracts, setter: setSubcontracts, placeholder: "25000" },
                ].map(({ label, value, setter, placeholder }) => (
                  <div key={label}>
                    <label className="text-xs text-gray-400 uppercase tracking-wide">{label}</label>
                    <input type="number" value={value} onChange={(e) => setter(e.target.value)} placeholder={placeholder} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Indirect Cost Rate</label>
                  <select value={indirectCosts} onChange={(e) => setIndirectCosts(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm">
                    {INDIRECT_OPTIONS.map((i) => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-gray-400 uppercase tracking-wide">Cost Share / Matching Funds ($)</label>
                  <input type="number" value={costShare} onChange={(e) => setCostShare(e.target.value)} placeholder="50000" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white mt-1 text-sm" />
                </div>
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white transition disabled:opacity-50" style={{ backgroundColor: "hsl(45deg, 70%, 55%)" }}>
              {loading ? "Building Budget..." : "Generate Grant Budget"}
            </button>
          </div>

          <div>
            {output ? (
              <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-200">Grant Budget</h2>
                  <button onClick={() => navigator.clipboard.writeText(output)} className="text-xs px-3 py-1 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition">📋 Copy</button>
                </div>
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">{output}</pre>
              </div>
            ) : (
              <div className="bg-gray-800/40 border border-dashed border-gray-700 rounded-2xl p-12 flex items-center justify-center">
                <p className="text-gray-500 text-center">Your grant budget will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

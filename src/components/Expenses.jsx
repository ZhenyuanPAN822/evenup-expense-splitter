import { useState } from "react";

export default function Expenses({ people, expenses, onAdd, onRemove, nameOf, colorOf, money }) {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [split, setSplit] = useState([]);
  const [open, setOpen] = useState(false);

  const allIds = people.map((p) => p.id);
  const submit = (e) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (!desc.trim() || !amt || amt <= 0 || !paidBy) return;
    onAdd({ desc: desc.trim(), amount: amt, paidBy, split: split.length ? split : allIds, date: new Date().toISOString().slice(0, 10) });
    setDesc(""); setAmount(""); setSplit([]); setOpen(false);
  };
  const toggleSplit = (id) => setSplit((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Expenses</h2>
        {!open && people.length >= 2 && (
          <button onClick={() => { setOpen(true); setPaidBy(people[0].id); setSplit(allIds); }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-3 py-1.5 text-sm font-semibold">+ Add expense</button>
        )}
      </div>

      {people.length < 2 && <p className="text-sm text-slate-500">Add at least 2 people to start splitting expenses.</p>}

      {open && (
        <form onSubmit={submit} className="bg-slate-50 rounded-xl p-3 space-y-3 mb-4">
          <div className="flex gap-2">
            <input autoFocus value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What for? (e.g. Dinner)"
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" inputMode="decimal"
              className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500">Paid by</span>
            <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)} className="rounded-lg border border-slate-200 px-2 py-1.5">
              {people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <div className="text-xs text-slate-500 mb-1">Split between</div>
            <div className="flex flex-wrap gap-1.5">
              {people.map((p) => (
                <button type="button" key={p.id} onClick={() => toggleSplit(p.id)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium border ${split.includes(p.id) ? "bg-emerald-100 border-emerald-300 text-emerald-800" : "bg-white border-slate-200 text-slate-500"}`}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setOpen(false)} className="text-sm text-slate-500 px-2">Cancel</button>
            <button className="bg-emerald-600 text-white rounded-lg px-4 py-1.5 text-sm font-semibold">Add</button>
          </div>
        </form>
      )}

      <div className="space-y-2">
        {expenses.length === 0 && <p className="text-sm text-slate-400 text-center py-6">No expenses yet.</p>}
        {expenses.map((e) => (
          <div key={e.id} className="group flex items-center gap-3 py-2 border-b border-slate-100 last:border-0">
            <div className="w-9 h-9 rounded-lg grid place-items-center text-white text-xs font-bold" style={{ background: colorOf(e.paidBy) }}>{nameOf(e.paidBy)[0]}</div>
            <div className="flex-1 min-w-0">
              <div className="font-medium truncate">{e.desc}</div>
              <div className="text-xs text-slate-400">{nameOf(e.paidBy)} paid · split {e.split.length} ways</div>
            </div>
            <div className="font-bold">{money(e.amount)}</div>
            <button onClick={() => onRemove(e.id)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 text-xs">✕</button>
          </div>
        ))}
      </div>
    </section>
  );
}

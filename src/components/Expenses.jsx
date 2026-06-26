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
    <section className="bg-card rounded-4xl border border-line p-6 sm:p-7">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-2xl">Expenses</h2>
        {!open && people.length >= 2 && <button onClick={() => { setOpen(true); setPaidBy(people[0].id); setSplit(allIds); }} className="bg-brand-600 hover:bg-brand-700 text-white rounded-full px-4 py-2 text-sm font-semibold transition-colors">+ Add</button>}
      </div>

      {people.length < 2 && <p className="text-sm text-mute">Add at least 2 people to start splitting.</p>}

      {open && (
        <form onSubmit={submit} className="bg-paper rounded-2xl p-4 space-y-3 mb-5">
          <div className="flex gap-2">
            <input autoFocus value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="What for?" className="flex-1 rounded-xl border border-line px-3 py-2.5 text-sm" />
            <div className="relative w-28"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-mute">$</span><input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" inputMode="decimal" className="w-full rounded-xl border border-line pl-7 pr-3 py-2.5 text-sm" /></div>
          </div>
          <div className="flex items-center gap-2 text-sm"><span className="text-mute">Paid by</span>
            <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)} className="rounded-xl border border-line px-3 py-2 bg-white">{people.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
          <div><div className="text-xs text-mute mb-1.5">Split between</div>
            <div className="flex flex-wrap gap-1.5">{people.map((p) => <button type="button" key={p.id} onClick={() => toggleSplit(p.id)} className={`rounded-full px-3 py-1 text-xs font-medium border transition-colors ${split.includes(p.id) ? "bg-brand-100 border-brand-300 text-brand-800" : "bg-white border-line text-mute"}`}>{p.name}</button>)}</div></div>
          <div className="flex justify-end gap-2"><button type="button" onClick={() => setOpen(false)} className="text-sm text-mute px-2">Cancel</button><button className="bg-ink text-white rounded-full px-5 py-2 text-sm font-semibold">Add expense</button></div>
        </form>
      )}

      <div className="divide-y divide-line">
        {expenses.length === 0 && <p className="text-sm text-mute text-center py-8">No expenses yet.</p>}
        {expenses.map((e) => (
          <div key={e.id} className="group flex items-center gap-3.5 py-3.5">
            <div className="w-11 h-11 rounded-2xl grid place-items-center text-white font-bold" style={{ background: colorOf(e.paidBy) }}>{nameOf(e.paidBy)[0]}</div>
            <div className="flex-1 min-w-0"><div className="font-semibold truncate">{e.desc}</div><div className="text-xs text-mute">{nameOf(e.paidBy)} paid · split {e.split.length} {e.split.length > 1 ? "ways" : "way"}</div></div>
            <div className="font-display font-bold">{money(e.amount)}</div>
            <button onClick={() => onRemove(e.id)} className="opacity-0 group-hover:opacity-100 text-line hover:text-rose-400 text-xs transition-opacity">✕</button>
          </div>
        ))}
      </div>
    </section>
  );
}

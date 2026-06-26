import { useEffect, useMemo, useState } from "react";
import { loadState, saveState, seedIfEmpty, computeBalances, simplifyDebts, totalSpent, money, uid } from "./lib.js";
import Expenses from "./components/Expenses.jsx";
import Settle from "./components/Settle.jsx";

const AV = ["#059669", "#6366f1", "#f59e0b", "#ef4444", "#0ea5e9", "#ec4899", "#8b5cf6", "#14b8a6"];

export default function App() {
  const [state, setState] = useState({ group: "My group", people: [], expenses: [] });
  const [newPerson, setNewPerson] = useState("");
  useEffect(() => { seedIfEmpty(); setState(loadState()); }, []);
  const update = (s) => { setState(s); saveState(s); };

  const { group, people, expenses } = state;
  const balances = useMemo(() => computeBalances(people, expenses), [people, expenses]);
  const settle = useMemo(() => simplifyDebts(balances), [balances]);
  const total = totalSpent(expenses);
  const nameOf = (id) => people.find((p) => p.id === id)?.name || "—";
  const colorOf = (id) => AV[people.findIndex((p) => p.id === id) % AV.length] || "#94a3b8";

  const addPerson = () => { if (newPerson.trim()) { update({ ...state, people: [...people, { id: uid("p"), name: newPerson.trim() }] }); setNewPerson(""); } };
  const addExpense = (e) => update({ ...state, expenses: [{ ...e, id: uid("e") }, ...expenses] });
  const removeExpense = (id) => update({ ...state, expenses: expenses.filter((e) => e.id !== id) });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-ink text-paper">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-7 pb-9">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-lg flex items-center gap-2"><span className="w-6 h-6 rounded-lg bg-brand-500 grid place-items-center text-ink text-sm font-black">≈</span>EvenUp</span>
            <span className="text-xs text-paper/50 uppercase tracking-widest">Split · Settle · Simple</span>
          </div>
          <input value={group} onChange={(e) => update({ ...state, group: e.target.value })} className="bg-transparent font-display font-bold text-4xl sm:text-5xl mt-6 outline-none border-b border-transparent focus:border-paper/30 w-full max-w-md" />
          <div className="flex flex-wrap gap-x-10 gap-y-4 mt-7">
            {[[money(total), "total spent"], [people.length ? money(total / people.length) : "$0", "per person"], [expenses.length, "expenses"], [people.length, "people"]].map(([v, l]) => (
              <div key={l}><div className="font-display font-bold text-2xl text-brand-400">{v}</div><div className="text-[11px] text-paper/50 uppercase tracking-wider">{l}</div></div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {people.map((p, i) => (
              <span key={p.id} className="flex items-center gap-1.5 bg-white/10 rounded-full pl-1 pr-3 py-1 text-sm">
                <span className="w-6 h-6 rounded-full grid place-items-center text-xs font-bold text-ink" style={{ background: AV[i % AV.length] }}>{p.name[0]}</span>{p.name}
              </span>
            ))}
            <span className="flex items-center bg-white rounded-full overflow-hidden">
              <input value={newPerson} onChange={(e) => setNewPerson(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addPerson()} placeholder="Add person" className="text-ink text-sm px-3 py-1.5 outline-none w-28" />
              <button onClick={addPerson} className="text-brand-600 font-bold px-3">+</button>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-5xl w-full px-5 sm:px-8 py-10 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3"><Expenses people={people} expenses={expenses} onAdd={addExpense} onRemove={removeExpense} nameOf={nameOf} colorOf={colorOf} money={money} /></div>
        <div className="lg:col-span-2"><Settle people={people} balances={balances} settle={settle} nameOf={nameOf} colorOf={colorOf} money={money} /></div>
      </main>

      <footer className="border-t border-line bg-card">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 py-6 text-sm text-mute flex flex-wrap justify-between gap-2">
          <span>EvenUp — the fewest payments to settle any group's expenses. Local-first, private.</span>
          <span>Built for InnovatorsX · no sign-up</span>
        </div>
      </footer>
    </div>
  );
}

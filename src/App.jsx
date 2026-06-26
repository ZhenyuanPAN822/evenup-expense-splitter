import { useEffect, useMemo, useState } from "react";
import { loadState, saveState, seedIfEmpty, computeBalances, simplifyDebts, totalSpent, money, uid } from "./lib.js";
import Expenses from "./components/Expenses.jsx";
import Settle from "./components/Settle.jsx";

const AV = ["#10b981", "#6366f1", "#f59e0b", "#ef4444", "#0ea5e9", "#ec4899", "#8b5cf6", "#14b8a6"];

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
      <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="text-emerald-100 text-xs font-semibold uppercase tracking-wider">EvenUp · split shared expenses</div>
              <input value={group} onChange={(e) => update({ ...state, group: e.target.value })}
                className="bg-transparent text-2xl font-extrabold outline-none border-b border-transparent focus:border-white/50" />
            </div>
            <div className="flex gap-6 text-right">
              <div><div className="text-2xl font-extrabold">{money(total)}</div><div className="text-emerald-100 text-xs">total spent</div></div>
              <div><div className="text-2xl font-extrabold">{people.length}</div><div className="text-emerald-100 text-xs">people</div></div>
            </div>
          </div>
          {/* people */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {people.map((p, i) => (
              <span key={p.id} className="flex items-center gap-1.5 bg-white/15 rounded-full pl-1 pr-3 py-1 text-sm">
                <span className="w-6 h-6 rounded-full grid place-items-center text-xs font-bold" style={{ background: AV[i % AV.length] }}>{p.name[0]}</span>
                {p.name}
              </span>
            ))}
            <span className="flex items-center bg-white rounded-full overflow-hidden">
              <input value={newPerson} onChange={(e) => setNewPerson(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addPerson()}
                placeholder="Add person" className="text-slate-800 text-sm px-3 py-1.5 outline-none w-28" />
              <button onClick={addPerson} className="text-emerald-700 font-bold px-3">+</button>
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-8 grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <Expenses people={people} expenses={expenses} onAdd={addExpense} onRemove={removeExpense} nameOf={nameOf} colorOf={colorOf} money={money} />
        </div>
        <div className="lg:col-span-2">
          <Settle people={people} balances={balances} settle={settle} nameOf={nameOf} colorOf={colorOf} money={money} />
        </div>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500 flex flex-wrap justify-between gap-2">
          <span>EvenUp — track who paid, see who owes whom, settle up in the fewest payments.</span>
          <span>Built for InnovatorsX · local-first · no sign-up</span>
        </div>
      </footer>
    </div>
  );
}

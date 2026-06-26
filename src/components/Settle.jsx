export default function Settle({ people, balances, settle, nameOf, colorOf, money }) {
  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200 p-5">
        <h2 className="text-lg font-bold mb-3">Balances</h2>
        {people.length === 0 && <p className="text-sm text-slate-400">Add people to see balances.</p>}
        <div className="space-y-2">
          {people.map((p) => {
            const b = balances[p.id] || 0;
            const pos = b > 0.005, neg = b < -0.005;
            return (
              <div key={p.id} className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full grid place-items-center text-white text-xs font-bold" style={{ background: colorOf(p.id) }}>{p.name[0]}</span>
                <span className="flex-1 font-medium">{p.name}</span>
                <span className={`text-sm font-semibold ${pos ? "text-emerald-600" : neg ? "text-rose-500" : "text-slate-400"}`}>
                  {pos ? `gets back ${money(b)}` : neg ? `owes ${money(-b)}` : "settled"}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold">Settle up</h2>
          <span className="text-xs text-slate-400">fewest payments</span>
        </div>
        {settle.length === 0 ? (
          <div className="text-center py-6 text-emerald-600 font-medium">🎉 All settled up!</div>
        ) : (
          <div className="space-y-2">
            {settle.map((t, i) => (
              <div key={i} className="flex items-center gap-2 bg-emerald-50 rounded-xl p-2.5">
                <span className="w-7 h-7 rounded-full grid place-items-center text-white text-xs font-bold" style={{ background: colorOf(t.from) }}>{nameOf(t.from)[0]}</span>
                <span className="font-medium text-sm">{nameOf(t.from)}</span>
                <span className="text-slate-400">→</span>
                <span className="w-7 h-7 rounded-full grid place-items-center text-white text-xs font-bold" style={{ background: colorOf(t.to) }}>{nameOf(t.to)[0]}</span>
                <span className="font-medium text-sm">{nameOf(t.to)}</span>
                <span className="ml-auto font-bold text-emerald-700">{money(t.amount)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function Settle({ people, balances, settle, nameOf, colorOf, money }) {
  return (
    <div className="space-y-6 lg:sticky lg:top-6">
      <section className="bg-card rounded-4xl border border-line p-6 sm:p-7">
        <h2 className="font-display text-2xl mb-4">Balances</h2>
        {people.length === 0 && <p className="text-sm text-mute">Add people to see balances.</p>}
        <div className="space-y-2.5">
          {people.map((p) => {
            const b = balances[p.id] || 0, pos = b > 0.005, neg = b < -0.005;
            return (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full grid place-items-center text-white text-xs font-bold" style={{ background: colorOf(p.id) }}>{p.name[0]}</span>
                <span className="flex-1 font-medium">{p.name}</span>
                <span className={`text-sm font-semibold ${pos ? "text-brand-600" : neg ? "text-rose-500" : "text-mute"}`}>{pos ? `gets ${money(b)}` : neg ? `owes ${money(-b)}` : "settled"}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-ink text-paper rounded-4xl p-6 sm:p-7">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-2xl">Settle up</h2>
          <span className="text-[11px] text-paper/50 uppercase tracking-wider">fewest payments</span>
        </div>
        {settle.length === 0 ? (
          <div className="text-center py-8"><div className="text-4xl mb-2">🎉</div><div className="font-display text-xl text-brand-400">All settled up!</div></div>
        ) : (
          <div className="space-y-2.5">
            {settle.map((t, i) => (
              <div key={i} className="flex items-center gap-2.5 bg-white/8 rounded-2xl p-3">
                <span className="w-8 h-8 rounded-full grid place-items-center text-ink text-xs font-bold" style={{ background: colorOf(t.from) }}>{nameOf(t.from)[0]}</span>
                <span className="font-medium text-sm">{nameOf(t.from)}</span>
                <span className="text-paper/40">→</span>
                <span className="w-8 h-8 rounded-full grid place-items-center text-ink text-xs font-bold" style={{ background: colorOf(t.to) }}>{nameOf(t.to)[0]}</span>
                <span className="font-medium text-sm">{nameOf(t.to)}</span>
                <span className="ml-auto font-display font-bold text-brand-400">{money(t.amount)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

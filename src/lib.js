// EvenUp — shared-expense engine: ledger, balances & minimal settle-up.
// Browser runtime: Date / Math.random are fine here.

export const money = (n) => "$" + (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: 2 });
export const uid = (p = "x") => p + Date.now().toString(36) + Math.floor(Math.random() * 1000);

const GKEY = "evenup_v1";
const SEED = "evenup_seeded_v1";
const read = (fb) => { try { return JSON.parse(localStorage.getItem(GKEY)) ?? fb; } catch { return fb; } };
export const loadState = () => read({ group: "My group", people: [], expenses: [] });
export const saveState = (s) => { try { localStorage.setItem(GKEY, JSON.stringify(s)); } catch { /* */ } };

// Net balance per person: positive => others owe them; negative => they owe.
export function computeBalances(people, expenses) {
  const bal = {};
  people.forEach((p) => (bal[p.id] = 0));
  for (const e of expenses) {
    const split = e.split && e.split.length ? e.split : people.map((p) => p.id);
    const share = e.amount / split.length;
    if (bal[e.paidBy] !== undefined) bal[e.paidBy] += e.amount;
    for (const pid of split) if (bal[pid] !== undefined) bal[pid] -= share;
  }
  // round to cents
  for (const k of Object.keys(bal)) bal[k] = Math.round(bal[k] * 100) / 100;
  return bal;
}

// Greedy debt simplification: minimise the number of settle-up transactions.
export function simplifyDebts(balances) {
  const creditors = [], debtors = [];
  for (const [id, b] of Object.entries(balances)) {
    if (b > 0.005) creditors.push({ id, amt: b });
    else if (b < -0.005) debtors.push({ id, amt: -b });
  }
  creditors.sort((a, b) => b.amt - a.amt);
  debtors.sort((a, b) => b.amt - a.amt);
  const tx = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amt, creditors[j].amt);
    tx.push({ from: debtors[i].id, to: creditors[j].id, amount: Math.round(pay * 100) / 100 });
    debtors[i].amt -= pay; creditors[j].amt -= pay;
    if (debtors[i].amt < 0.005) i++;
    if (creditors[j].amt < 0.005) j++;
  }
  return tx;
}

export const totalSpent = (expenses) => expenses.reduce((a, e) => a + e.amount, 0);

export function seedIfEmpty() {
  if (localStorage.getItem(SEED)) return;
  const ids = { a: uid("p"), s: uid("p"), j: uid("p"), r: uid("p") };
  const people = [
    { id: ids.a, name: "Alex" }, { id: ids.s, name: "Sam" },
    { id: ids.j, name: "Jordan" }, { id: ids.r, name: "Riya" },
  ];
  const all = people.map((p) => p.id);
  const expenses = [
    { id: uid("e"), desc: "Beach house (2 nights)", amount: 240, paidBy: ids.a, split: all, date: "2026-06-20" },
    { id: uid("e"), desc: "Group dinner", amount: 84, paidBy: ids.s, split: all, date: "2026-06-20" },
    { id: uid("e"), desc: "Cab to airport", amount: 46, paidBy: ids.j, split: all, date: "2026-06-21" },
    { id: uid("e"), desc: "Groceries", amount: 60, paidBy: ids.r, split: [ids.a, ids.s, ids.r], date: "2026-06-21" },
  ];
  saveState({ group: "Goa Trip 🌴", people, expenses });
  localStorage.setItem(SEED, "1");
}

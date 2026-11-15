import clsx from "clsx";
import { useEffect, useState } from "react";
import { useStore } from "../store";
import { addDays, fullName } from "../utils";
import { Button, Sheet, Textarea } from "./ui";

/**
 * A phone can't tell the CRM whether a call connected or a text was sent. So: when someone taps Call / Text / Email on a customer
 * (any link carrying data-customer), we remember it. When they come back to the CRM we ask, in one tap, what happened, and save it to
 * the customer's History (with an optional follow-up). Remembered in localStorage so it survives the app being closed in the background.
 */

type Way = "call" | "text" | "email";
type Pending = { customerId: string; way: Way; at: number };
const KEY = "sunflow-crm-pending-contact";
const MAX_AGE = 6 * 3600 * 1000;

const read = (): Pending | null => {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null") as Pending | null;
    return p && Date.now() - p.at < MAX_AGE ? p : null;
  } catch { return null; }
};
const write = (p: Pending | null) => {
  try { p ? localStorage.setItem(KEY, JSON.stringify(p)) : localStorage.removeItem(KEY); } catch { /* private mode: no prompt, nothing lost */ }
};

const OUTCOMES: Record<Way, { label: string; text: string }[]> = {
  call: [
    { label: "Spoke to them", text: "Called and spoke to them" },
    { label: "No answer", text: "Called, no answer" },
    { label: "Left a message", text: "Called, left a message" },
  ],
  text: [{ label: "Text sent", text: "Sent a text message" }],
  email: [{ label: "Email sent", text: "Sent an email" }],
};

const FOLLOW_UPS = [
  { label: "None", days: null },
  { label: "Tomorrow", days: 1 },
  { label: "In 3 days", days: 3 },
  { label: "Next week", days: 7 },
] as const;

export default function ContactPrompt() {
  const { db, addNote, addTask } = useStore();
  const [pending, setPending] = useState<Pending | null>(null);
  const [outcome, setOutcome] = useState(0);
  const [note, setNote] = useState("");
  const [follow, setFollow] = useState<number | null>(null);

  // 1. remember taps on Call / Text / Email links
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-customer]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const way: Way | null = href.startsWith("tel:") ? "call" : href.startsWith("sms:") ? "text" : href.startsWith("mailto:") ? "email" : null;
      if (way) write({ customerId: a.dataset.customer!, way, at: Date.now() });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // 2. when they come back, ask what happened
  useEffect(() => {
    const check = () => {
      if (document.visibilityState !== "visible") return;
      const p = read();
      if (p && Date.now() - p.at > 2500) setPending((cur) => cur ?? p);
    };
    check();
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => { document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check); };
  }, []);

  const customer = pending ? db.customers.find((c) => c.id === pending.customerId) : undefined;
  useEffect(() => { if (pending && !customer) { write(null); setPending(null); } }, [pending, customer]);
  if (!pending || !customer) return null;

  const done = () => { write(null); setPending(null); setOutcome(0); setNote(""); setFollow(null); };
  const options = OUTCOMES[pending.way];
  const verb = pending.way === "call" ? "called" : pending.way === "text" ? "texted" : "emailed";

  function save() {
    const base = options[outcome].text;
    addNote({ customerId: customer!.id, kind: pending!.way === "call" ? "call" : pending!.way === "email" ? "email" : "note", text: note.trim() ? `${base}: ${note.trim()}` : base });
    if (follow != null) {
      addTask({ customerId: customer!.id, kind: pending!.way === "email" ? "email" : "call", due: addDays(follow), note: note.trim() || `Follow up after ${pending!.way}` });
    }
    done();
  }

  return (
    <Sheet
      title={`You just ${verb} ${fullName(customer)}`}
      onClose={done}
      footer={
        <div className="flex gap-3">
          <Button variant="soft" className="flex-1" onClick={done}>{pending.way === "call" ? "Didn't call" : "Didn't send"}</Button>
          <Button className="flex-1" onClick={save}>Save to history</Button>
        </div>
      }
    >
      {options.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="What happened">
          {options.map((o, i) => (
            <button key={o.label} type="button" role="radio" aria-checked={outcome === i} onClick={() => setOutcome(i)}
              className={clsx("min-h-11 rounded-full border px-4 text-sm font-semibold", outcome === i ? "border-navy-900 bg-navy-900 text-white" : "border-mist-200 bg-white text-mist-500")}>
              {o.label}
            </button>
          ))}
        </div>
      )}
      <Textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything worth remembering? (optional)" autoFocus />
      <p className="mb-2 mt-4 text-sm font-semibold text-navy-900">Follow up again?</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Follow-up">
        {FOLLOW_UPS.map((f) => (
          <button key={f.label} type="button" role="radio" aria-checked={follow === f.days} onClick={() => setFollow(f.days)}
            className={clsx("min-h-10 rounded-full border px-3.5 text-sm font-semibold", follow === f.days ? "border-navy-900 bg-navy-900 text-white" : "border-mist-200 bg-white text-mist-500")}>
            {f.label}
          </button>
        ))}
      </div>
    </Sheet>
  );
}

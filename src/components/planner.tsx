import { useEffect, useMemo, useState } from "react";
import {
  addDays,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { enUS, es } from "date-fns/locale";
import { destinations, findDestination, tx } from "@/lib/content";
import { sqlCalendarTrips } from "@/lib/archive";
import { useI18n } from "@/lib/i18n";
import { seedTrips, useHydrated, useStore, type Trip } from "@/lib/store";
import { Modal, SectionIcon } from "@/components/ui";

type View = "month" | "week" | "agenda";

const emptyForm = {
  id: "",
  title: "",
  destinationId: "",
  start: "",
  time: "09:00",
  days: "3",
  notes: "",
};

export function Planner({
  draftDestination,
  onDraftConsumed,
}: {
  draftDestination: string | null;
  onDraftConsumed: () => void;
}) {
  const { t, lang } = useI18n();
  const hydrated = useHydrated();
  const stored = useStore((s) => s.trips);
  const trips = hydrated ? stored : seedTrips;
  const calendarTrips = useMemo(() => {
    const ids = new Set(trips.map((trip) => trip.id));
    return [...trips, ...sqlCalendarTrips.filter((trip) => !ids.has(trip.id))];
  }, [trips]);
  const addTrip = useStore((s) => s.addTrip);
  const notify = useStore((s) => s.notify);
  const updateTrip = useStore((s) => s.updateTrip);
  const removeTrip = useStore((s) => s.removeTrip);
  const plan = useStore((s) => s.plan);
  const locale = lang === "es" ? es : enUS;
  const [cursor, setCursor] = useState(() => new Date());
  const [view, setView] = useState<View>("month");
  const [form, setForm] = useState(emptyForm);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  useEffect(() => {
    if (!draftDestination) return;
    const dest = findDestination(draftDestination);
    setForm({
      ...emptyForm,
      destinationId: draftDestination,
      title: dest ? tx(lang, dest.name) : "",
      start: format(addDays(new Date(), 14), "yyyy-MM-dd"),
    });
    setOpen(true);
    onDraftConsumed();
  }, [draftDestination, lang, onDraftConsumed]);

  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(cursor), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const weekDays = useMemo(() => {
    const start = startOfWeek(cursor, { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end: endOfWeek(cursor, { weekStartsOn: 1 }) });
  }, [cursor]);

  const onDay = (day: Date) => calendarTrips.filter((trip) => trip.start === format(day, "yyyy-MM-dd"));

  const openNew = (day?: Date) => {
    setError("");
    setForm({
      ...emptyForm,
      start: format(day ?? cursor, "yyyy-MM-dd"),
    });
    setOpen(true);
  };

  const openEdit = (trip: Trip) => {
    setError("");
    setForm({
      id: trip.id,
      title: trip.title,
      destinationId: trip.destinationId,
      start: trip.start,
      time: trip.time,
      days: String(trip.days),
      notes: trip.notes,
    });
    setOpen(true);
  };

  const save = () => {
    const days = Number(form.days);
    if (!form.title.trim() || !form.destinationId || !form.start || !Number.isFinite(days) || days < 1) {
      setError(t("planRequired"));
      return;
    }
    const trip: Trip = {
      id: form.id || crypto.randomUUID(),
      title: form.title.trim(),
      destinationId: form.destinationId,
      start: form.start,
      time: form.time || "09:00",
      days: Math.min(60, Math.round(days)),
      notes: form.notes.trim(),
    };
    if (form.id) updateTrip(trip);
    else if (!addTrip(trip)) {
      setError(t("planLimit"));
      return;
    }
    setOpen(false);
  };

  const exportAgenda = () => {
    const lines = calendarTrips.map((trip) => {
      const dest = findDestination(trip.destinationId);
      const place = dest ? tx(lang, dest.name) : trip.destinationId;
      return `${trip.start} ${trip.time} · ${trip.title} · ${place} · ${trip.days} ${t("daysSuffix")}${trip.notes ? ` · ${trip.notes}` : ""}`;
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "gateworld-agenda.txt";
    a.click();
    URL.revokeObjectURL(url);
    notify(t("planExport"));
  };

  const today = format(new Date(), "yyyy-MM-dd");
  const upcoming = [...calendarTrips].filter((trip) => trip.start >= today).sort((a, b) => a.start.localeCompare(b.start));
  const past = [...calendarTrips].filter((trip) => trip.start < today).sort((a, b) => b.start.localeCompare(a.start));

  const renderTrip = (trip: Trip) => {
    const dest = findDestination(trip.destinationId);
    return (
      <article key={trip.id} className="trip">
        <h3>
          {trip.title} {trip.demo ? <span className="badge">{t("planDemo")}</span> : null}
        </h3>
        <p className="muted" style={{ margin: 0 }}>
          {dest ? tx(lang, dest.name) : trip.destinationId} · {trip.start} · {trip.time} · {trip.days} {t("daysSuffix")}
        </p>
        {trip.notes ? <p style={{ marginBottom: 0 }}>{trip.notes}</p> : null}
        {trips.some((item) => item.id === trip.id) ? (
          <>
            <div className="actions" style={{ marginTop: "0.5rem" }}>
              <button type="button" className="btn btn-soft" onClick={() => openEdit(trip)}>
                {t("planEdit")}
              </button>
              {confirmId === trip.id ? (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    removeTrip(trip.id);
                    setConfirmId(null);
                  }}
                >
                  {t("planConfirm")}
                </button>
              ) : (
                <button type="button" className="btn btn-ghost" onClick={() => setConfirmId(trip.id)}>
                  {t("planDelete")}
                </button>
              )}
            </div>
            {confirmId === trip.id ? <p className="err">{t("planDeleteAsk")}</p> : null}
          </>
        ) : null}
      </article>
    );
  };

  return (
    <section id="agenda" className="section">
      <div className="section-head">
        <h2><SectionIcon name="agenda" />{t("planTitle")}</h2>
        <p>{t("planLead")}</p>
      </div>
      <div className="cal-head">
        <div className="chips">
          <button type="button" className="chip" aria-pressed={view === "month"} onClick={() => setView("month")}>
            {t("planMonth")}
          </button>
          <button type="button" className="chip" aria-pressed={view === "week"} onClick={() => setView("week")}>
            {t("planWeek")}
          </button>
          <button type="button" className="chip" aria-pressed={view === "agenda"} onClick={() => setView("agenda")}>
            {t("planAgenda")}
          </button>
        </div>
        <div className="actions">
          <button type="button" className="btn btn-soft" onClick={() => setCursor(addDays(cursor, view === "month" ? -30 : -7))}>
            ←
          </button>
          <strong>{format(cursor, view === "month" ? "LLLL yyyy" : "d MMM yyyy", { locale })}</strong>
          <button type="button" className="btn btn-soft" onClick={() => setCursor(addDays(cursor, view === "month" ? 30 : 7))}>
            →
          </button>
          <button type="button" className="btn" onClick={() => openNew()}>
            {t("planNew")}
          </button>
          <button type="button" className="btn btn-soft" onClick={exportAgenda}>
            {t("planExport")}
          </button>
        </div>
      </div>
      {view === "month" ? (
        <div className="month-grid">
          {weekDays.slice(0, 7).map((day) => (
            <div key={day.toISOString()} className="dow">
              {format(day, "EEE", { locale })}
            </div>
          ))}
          {monthDays.map((day) => {
            const items = onDay(day);
            return (
              <button
                key={day.toISOString()}
                type="button"
                className="day"
                data-today={isToday(day)}
                data-out={!isSameMonth(day, cursor)}
                onClick={() => openNew(day)}
              >
                <span>{format(day, "d")}</span>
                {items.slice(0, 2).map((item) => (
                  <span key={item.id} className="day-chip">
                    {item.title}
                  </span>
                ))}
                {items.length > 2 ? <span className="day-more">+{items.length - 2}</span> : null}
              </button>
            );
          })}
        </div>
      ) : null}
      {view === "week" ? (
        <div className="week-grid">
          {weekDays.map((day) => {
            const items = onDay(day);
            return (
              <div key={day.toISOString()} className="week-col">
                <strong>{format(day, "EEE d", { locale })}</strong>
                {items.length ? items.map(renderTrip) : <p className="muted">{t("planEmptyDay")}</p>}
                <button type="button" className="btn btn-soft" onClick={() => openNew(day)}>
                  {t("planNew")}
                </button>
              </div>
            );
          })}
        </div>
      ) : null}
      {view === "agenda" ? (
        <div>
          <h3>{t("planUpcoming")}</h3>
          {upcoming.length ? upcoming.map(renderTrip) : <div className="empty">{t("planNoUpcoming")}</div>}
          <h3>{t("planPast")}</h3>
          {past.length ? past.map(renderTrip) : <p className="muted">{t("planEmpty")}</p>}
        </div>
      ) : null}
      {calendarTrips.length === 0 ? <div className="empty">{t("planEmpty")}</div> : null}
      <p className="muted">{plan === "free" ? t("planLimit") : null}</p>
      <Modal open={open} title={form.id ? t("planEdit") : t("planNew")} closeLabel={t("commonClose")} onClose={() => setOpen(false)}>
        <div className="field">
          <label>
            {t("planName")}
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </label>
          <label>
            {t("planDest")}
            <select value={form.destinationId} onChange={(e) => setForm({ ...form, destinationId: e.target.value })}>
              <option value="">{t("globePick")}</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {tx(lang, d.name)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("planDate")}
            <input type="date" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} />
          </label>
          <label>
            {t("planTime")}
            <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          </label>
          <label>
            {t("planDays")}
            <input type="number" min={1} max={60} value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} />
          </label>
          <label>
            {t("planNotes")}
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </label>
          {error ? <p className="err">{error}</p> : null}
          <div className="actions">
            <button type="button" className="btn" onClick={save}>
              {t("planSave")}
            </button>
            <button type="button" className="btn btn-soft" onClick={() => setOpen(false)}>
              {t("planCancel")}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}

export function tripDateLabel(iso: string) {
  return format(parseISO(iso), "yyyy-MM-dd");
}

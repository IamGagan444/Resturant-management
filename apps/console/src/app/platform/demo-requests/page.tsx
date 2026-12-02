"use client";

import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { DEMO_STATUS_LABEL, DemoRequestStatus, type DemoRequestView } from "@rms/contracts";
import { CalendarClock, Inbox, Mail, MapPin, MessageCircle, NotebookPen, Phone, RefreshCw, Rocket, Search, Store, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import { Badge, Button, EmptyState, Field, FormError, LinkButton, SelectField } from "@/components/ui";
import { DropdownMenuItem, RowActions } from "@/components/ui/dropdown-menu";
import { Loadable, confirm, notify } from "@/components/ui/feedback";
import { Modal } from "@/components/ui/modal";
import { ListSkeleton } from "@/components/ui/skeleton";
import { PageTitle, timeAgo } from "@/components/platform/common";
import { cn } from "@/lib/utils";

type Status = DemoRequestView["status"];
const STATUSES = DemoRequestStatus.options;
const TONE: Record<Status, "brand" | "neutral" | "fresh" | "warn" | "late"> = { NEW: "brand", CONTACTED: "warn", DEMO_DONE: "neutral", CONVERTED: "fresh", CLOSED: "neutral" };

/** Digits only, with India's 91 in front of a bare 10-digit number: what wa.me and tel: links want. */
const intl = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

function mapUrl(d: DemoRequestView) {
  if (d.latitude !== null && d.longitude !== null) return `https://www.google.com/maps/search/?api=1&query=${d.latitude},${d.longitude}`;
  const q = [d.restaurantName, d.address, d.city, d.state, d.pincode].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/** Super admin: "Book a demo" requests from the website. Call or WhatsApp the owner, keep notes, then onboard them. */
export default function DemoRequestsPage() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<Status | "ALL" | "OPEN">("OPEN");
  const [q, setQ] = useState("");
  const [notesFor, setNotesFor] = useState<DemoRequestView | null>(null);

  const list = useQuery({
    queryKey: ["p", "demo-requests"],
    queryFn: () => api<DemoRequestView[]>("GET", "/v1/platform/demo-requests"),
    refetchInterval: 60_000,
  });
  const refresh = () => void qc.invalidateQueries({ queryKey: ["p", "demo-requests"] });

  const counts = useMemo(() => {
    const c: Record<string, number> = { ALL: 0, OPEN: 0 };
    for (const d of list.data ?? []) {
      c.ALL! += 1;
      c[d.status] = (c[d.status] ?? 0) + 1;
      if (d.status !== "CONVERTED" && d.status !== "CLOSED") c.OPEN! += 1;
    }
    return c;
  }, [list.data]);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (list.data ?? []).filter((d) => {
      if (filter === "OPEN" ? d.status === "CONVERTED" || d.status === "CLOSED" : filter !== "ALL" && d.status !== filter) return false;
      return !needle || `${d.restaurantName} ${d.contactName} ${d.phone} ${d.city} ${d.state} ${d.email ?? ""}`.toLowerCase().includes(needle);
    });
  }, [list.data, filter, q]);

  async function setStatus(d: DemoRequestView, status: Status) {
    try {
      await api("PATCH", `/v1/platform/demo-requests/${d.id}`, { status });
      refresh();
    } catch (e) {
      notify.error(e);
    }
  }

  async function remove(d: DemoRequestView) {
    if (!(await confirm({ title: `Delete the request from ${d.restaurantName}?`, description: "Their details and your notes are removed for good.", confirmLabel: "Delete", destructive: true })))
      return;
    try {
      await api("DELETE", `/v1/platform/demo-requests/${d.id}`);
      notify.ok("Deleted");
      refresh();
    } catch (e) {
      notify.error(e);
    }
  }

  const chips: { key: typeof filter; label: string }[] = [
    { key: "OPEN", label: "To follow up" },
    ...STATUSES.map((s) => ({ key: s, label: DEMO_STATUS_LABEL[s] })),
    { key: "ALL", label: "All" },
  ];

  return (
    <>
      <PageTitle
        title="Demo requests"
        hint="Restaurants that asked for a demo on the website. Call them, note what they said, and onboard them when they sign up."
        action={
          <Button variant="outline" onClick={refresh} disabled={list.isFetching}>
            <RefreshCw className={`h-4 w-4 ${list.isFetching ? "animate-spin" : ""}`} aria-hidden />
            Refresh
          </Button>
        }
      />
      <div className="mb-3 relative">
        <Search className="muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" aria-hidden />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search restaurant, person, phone or city" aria-label="Search demo requests" className="w-full pl-9" />
      </div>
      <div className="scroll-x mb-4 flex gap-1.5" role="tablist" aria-label="Filter by status">
        {chips.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={filter === c.key}
            onClick={() => setFilter(c.key)}
            className={cn(
              "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold whitespace-nowrap transition",
              filter === c.key ? "bg-brand text-brand-ink" : "bg-(--sunken) text-(--muted) hover:text-(--ink)",
            )}
          >
            {c.label}
            <span className="tabular-nums opacity-75">{counts[c.key] ?? 0}</span>
          </button>
        ))}
      </div>

      <Loadable query={list} skeleton={<ListSkeleton rows={4} />}>
        {() =>
          shown.length === 0 ? (
            <div className="surface line rounded-2xl border shadow-soft">
              <EmptyState
                icon={Inbox}
                title={q || filter !== "OPEN" ? "Nothing here" : "No one to follow up"}
                hint={q || filter !== "OPEN" ? "Try another filter or search." : "When an owner books a demo on the website, it shows up here."}
              />
            </div>
          ) : (
            <ul className="space-y-3">
              {shown.map((d) => (
                <li key={d.id} className="surface line rounded-2xl border shadow-soft">
                  <div className="flex items-start gap-3 p-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                      <Store className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-semibold">{d.restaurantName}</span>
                        <Badge tone={TONE[d.status]}>{DEMO_STATUS_LABEL[d.status]}</Badge>
                      </p>
                      <p className="muted mt-0.5 text-sm">
                        {[d.outletType, d.tables && `${d.tables} tables`, d.outlets && d.outlets > 1 && `${d.outlets} outlets`].filter(Boolean).join(" · ")}
                      </p>
                      <p className="mt-2 flex items-start gap-1.5 text-sm">
                        <MapPin className="muted mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <span>{[d.address, d.city, d.state, d.pincode].filter(Boolean).join(", ")}</span>
                      </p>
                      <p className="mt-1 text-sm">
                        <span className="font-medium">{d.contactName}</span>
                        <span className="muted"> · {d.phone}</span>
                        {d.email && <span className="muted"> · {d.email}</span>}
                      </p>
                      {d.preferredTime && (
                        <p className="muted mt-1 flex items-center gap-1.5 text-sm">
                          <CalendarClock className="h-4 w-4 shrink-0" aria-hidden /> Call: {d.preferredTime}
                        </p>
                      )}
                      {d.message && <p className="mt-2 rounded-lg bg-(--sunken) px-3 py-2 text-sm whitespace-pre-line">{d.message}</p>}
                      {d.notes && (
                        <p className="mt-2 flex gap-1.5 text-sm">
                          <NotebookPen className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />
                          <span className="whitespace-pre-line">{d.notes}</span>
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="muted text-xs whitespace-nowrap" title={new Date(d.createdAt).toLocaleString("en-IN")}>
                        {timeAgo(d.createdAt)}
                      </span>
                      <RowActions label={`More for ${d.restaurantName}`}>
                        <DropdownMenuItem onSelect={() => setNotesFor(d)}>
                          <NotebookPen className="h-4 w-4" aria-hidden /> {d.notes ? "Edit notes" : "Add notes"}
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => void remove(d)} className="text-late">
                          <Trash2 className="h-4 w-4" aria-hidden /> Delete
                        </DropdownMenuItem>
                      </RowActions>
                    </div>
                  </div>
                  <div className="line flex flex-wrap items-center gap-2 border-t px-4 py-3">
                    <LinkButton href={`tel:+${intl(d.phone)}`} variant="primary">
                        <Phone className="h-4 w-4" aria-hidden /> Call
                      </LinkButton>
                    <LinkButton href={`https://wa.me/${intl(d.phone)}?text=${encodeURIComponent(`Hi ${d.contactName}, this is Dishcart. You asked for a demo for ${d.restaurantName}. When is a good time to talk?`)}`} target="_blank" rel="noreferrer" variant="outline">
                        <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                      </LinkButton>
                    {d.email && (
                      <LinkButton href={`mailto:${d.email}?subject=${encodeURIComponent(`Your Dishcart demo for ${d.restaurantName}`)}`} variant="outline">
                          <Mail className="h-4 w-4" aria-hidden /> Email
                        </LinkButton>
                    )}
                    <LinkButton href={mapUrl(d)} target="_blank" rel="noreferrer" variant="outline">
                        <MapPin className="h-4 w-4" aria-hidden /> {d.latitude !== null ? "Pinned location" : "Map"}
                      </LinkButton>
                    {d.status !== "CONVERTED" && (
                      <LinkButton href={`/platform/onboard/?lead=${d.id}`} variant="outline">
                        <Rocket className="h-4 w-4" aria-hidden /> Onboard
                      </LinkButton>
                    )}
                    <SelectField
                      label="Status"
                      className="ml-auto w-40"
                      value={d.status}
                      onChange={(s) => void setStatus(d, s as Status)}
                      options={STATUSES.map((s) => ({ value: s, label: DEMO_STATUS_LABEL[s] }))}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )
        }
      </Loadable>

      {notesFor && <NotesModal lead={notesFor} onClose={() => setNotesFor(null)} onSaved={refresh} />}
    </>
  );
}

function NotesModal({ lead, onClose, onSaved }: { lead: DemoRequestView; onClose: () => void; onSaved: () => void }) {
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      await api("PATCH", `/v1/platform/demo-requests/${lead.id}`, { notes: notes.trim() || null });
      onSaved();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't save");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      open
      onOpenChange={(o) => !o && onClose()}
      title={`Notes · ${lead.restaurantName}`}
      description="Only super admins see these."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => void save()} disabled={busy}>
            Save
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Notes">
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={6} maxLength={2000} placeholder="What they said, when to call back, which plan fits" className="w-full" autoFocus />
        </Field>
        <FormError message={error} />
      </div>
    </Modal>
  );
}

import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ActionDialog } from "./ActionDialog";
import { supabase } from "@/integrations/supabase/client";
import { myBlocksKey, myRestrictionsKey } from "@/lib/safety-actions";

const field = "h-10 w-full rounded-xl border border-border bg-transparent px-3 text-sm outline-hidden focus:border-cyan/60";
const DARK = "vz-dark-scope";

/** "Are you sure?" step with a busy state for Log out, Reset and similar actions. */
export function ConfirmDialog({ title, body, confirmLabel, busyLabel, danger, busy, onConfirm, onClose }: { title: string | null; body: string; confirmLabel: string; busyLabel: string; danger?: boolean; busy: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <ActionDialog title={title} description={body} onClose={() => { if (!busy) onClose(); }} className={DARK}>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" disabled={busy} onClick={onClose}>Cancel</Button>
        <Button variant={danger ? "destructive" : "default"} disabled={busy} onClick={onConfirm}>{busy ? busyLabel : confirmLabel}</Button>
      </div>
    </ActionDialog>
  );
}

const KIND_LABEL: Record<string, string> = { block: "Blocked", mute: "Muted", restrict: "Restricted" };

/** Everyone I blocked, muted or restricted, with a way to undo each one. */
export function BlockedAccountsDialog({ open, userId, onClose }: { open: boolean; userId: string | undefined; onClose: () => void }) {
  const cache = useQueryClient();
  const key = ["restricted-accounts", userId] as const;
  const list = useQuery({
    queryKey: key, enabled: open && !!userId, staleTime: 0,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_restrictions").select("id,target_id,kind").eq("user_id", userId ?? "").order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      const ids = [...new Set((data ?? []).map(row => row.target_id))];
      const { data: people } = ids.length ? await supabase.from("profiles").select("id,username").in("id", ids) : { data: [] };
      const names = new Map((people ?? []).map(person => [person.id, person.username]));
      return (data ?? []).map(row => ({ id: row.id, kind: row.kind, username: names.get(row.target_id) ?? null }));
    },
  });
  async function undo(id: string) {
    const { error } = await supabase.from("user_restrictions").delete().eq("id", id);
    if (error) { toast.error("That couldn't be undone. Try again."); return; }
    toast.success("Removed.");
    void cache.invalidateQueries({ queryKey: key });
    void cache.invalidateQueries({ queryKey: myBlocksKey(userId) });
    void cache.invalidateQueries({ queryKey: myRestrictionsKey(userId) });
    void cache.invalidateQueries({ queryKey: ["direct-chats", userId] });
  }
  return (
    <ActionDialog title={open ? "Blocked & muted accounts" : null} description="Nobody is told when you block, mute or restrict them." onClose={onClose} className={DARK}>
      {!userId && <p className="text-sm text-muted-foreground">Sign in to block or mute people.</p>}
      {list.isLoading && <p role="status" className="text-sm text-muted-foreground">Loading…</p>}
      {list.isError && <Button variant="outline" onClick={() => void list.refetch()}>Couldn't load · Retry</Button>}
      {list.isSuccess && list.data.length === 0 && <p className="text-sm text-muted-foreground">You haven't blocked, muted or restricted anyone.</p>}
      <ul className="grid gap-2">{list.data?.map(row => (
        <li key={row.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border px-3 py-2">
          <span className="min-w-0"><span className="block truncate text-sm font-semibold">{row.username ? `@${row.username}` : "Account"}</span><span className="block text-[11px] text-muted-foreground">{KIND_LABEL[row.kind] ?? row.kind}</span></span>
          <Button size="sm" variant="outline" onClick={() => void undo(row.id)}>Undo</Button>
        </li>
      ))}</ul>
    </ActionDialog>
  );
}

const GUIDELINES = [
  "Be kind. Bullying, harassment, hate speech and threats are removed.",
  "No doxxing: never share someone's private details, photos or location without consent.",
  "No nudity, sexual content or content that sexualises minors. VYZUN is for ages 13 and up.",
  "Post only what you made or have the right to share.",
  "No scams, spam or pretending to be someone else.",
  "Anonymous does not mean unaccountable: every message is safety-checked and can be reported.",
];

export function GuidelinesDialog({ open, onClose, onReport }: { open: boolean; onClose: () => void; onReport: () => void }) {
  return (
    <ActionDialog title={open ? "Community guidelines & safety" : null} description="What keeps VYZUN safe for everyone." onClose={onClose} className={DARK}>
      <ul className="grid gap-2 text-sm">{GUIDELINES.map(rule => <li key={rule} className="rounded-xl border border-border px-3 py-2">{rule}</li>)}</ul>
      <p className="text-xs text-muted-foreground">To report something, open the ⋯ menu on any post, Reel, chat or profile. In an emergency, contact local emergency services first.</p>
      <Button variant="outline" onClick={onReport}>Report a problem to support</Button>
    </ActionDialog>
  );
}

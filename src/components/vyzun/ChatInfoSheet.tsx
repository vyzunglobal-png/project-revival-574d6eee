import { Link } from "@tanstack/react-router";
import { Ban, BellOff, Bell, EyeOff, Flag, Images, Palette, Search, ShieldCheck, Timer, User, X } from "lucide-react";
import type { ReactNode } from "react";
import { ChatAvatar } from "./ChatAvatar";
import { CHAT_TINTS, VANISH_OPTIONS, type ChatLook } from "@/lib/chat-look";
import { cn } from "@/lib/utils";

export type ChatPerson = { id: string; username: string; display_name: string | null; avatar_url: string | null };
export type SharedItem = { id: string; label: string; detail: string; reelId?: string | undefined };

function Row({ icon, label, hint, children, onClick }: { icon: ReactNode; label: string; hint?: string | undefined; children?: ReactNode; onClick?: (() => void) | undefined }) {
  const head = <><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border text-cyan">{icon}</span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{label}</span>{hint && <span className="block text-[11px] leading-snug text-muted-foreground">{hint}</span>}</span></>;
  return <div className="rounded-2xl border border-border bg-card/60 p-3">
    {onClick ? <button type="button" onClick={onClick} className="flex w-full items-center gap-3 text-left active:opacity-80">{head}</button> : <div className="flex items-center gap-3">{head}</div>}
    {children && <div className="mt-2.5">{children}</div>}
  </div>;
}
const chip = "h-8 rounded-full border border-border px-3 text-xs font-semibold";

/** Chat Info: opened by tapping the name in a chat. Profile, Search, Mute, Customize, Disappearing messages, Privacy & safety, Shared media. */
export function ChatInfoSheet({ person, onClose, muted, onMute, look, onLook, shared, onSearch, restricted, blocked, onRestrict, onBlock, onReport }: {
  person: ChatPerson | null; onClose: () => void;
  muted: boolean; onMute: () => void;
  look: ChatLook; onLook: (patch: Partial<ChatLook>) => void;
  shared: SharedItem[]; onSearch: () => void;
  restricted: boolean; blocked: boolean; onRestrict: () => void; onBlock: () => void; onReport: () => void;
}) {
  if (!person) return null;
  const name = person.display_name || person.username;
  return (
    <div role="dialog" aria-modal="true" aria-label="Chat info" className="vz-dark-scope fixed inset-0 z-[60] flex items-end justify-center bg-black/60" onClick={onClose}>
      <div onClick={event => event.stopPropagation()} className="max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-popover p-4 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
        <div className="flex items-center gap-3">
          <ChatAvatar username={person.username} avatarUrl={person.avatar_url} className="h-14 w-14 text-lg" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-lg font-semibold">{name}</h2>
            <p className="truncate text-sm text-muted-foreground">@{person.username}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close chat info" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border"><X className="h-4 w-4" /></button>
        </div>
        <div className="mt-4 grid gap-2">
          <Link to="/profile" search={{ u: person.username }} className="block"><Row icon={<User className="h-4 w-4" />} label="Profile" hint={`Open @${person.username}'s profile`} /></Link>
          <Row icon={<Search className="h-4 w-4" />} label="Search" hint="Find a message in this chat" onClick={() => { onSearch(); onClose(); }} />
          <Row icon={muted ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />} label={muted ? "Unmute" : "Mute"} hint={muted ? "This chat is muted" : "Stop alerts from this chat"} onClick={onMute} />
          <Row icon={<Palette className="h-4 w-4" />} label="Customize" hint="Colour of your message bubbles in this chat">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Bubble colour">{CHAT_TINTS.map(tint => <button key={tint.key} type="button" aria-pressed={look.tint === tint.key} onClick={() => onLook({ tint: tint.key })} className={cn(chip, look.tint === tint.key && "bg-gradient-vyzun border-transparent text-primary-foreground")}>{tint.label}</button>)}</div>
          </Row>
          <Row icon={<Timer className="h-4 w-4" />} label="Disappearing messages" hint="Hides older messages on your side of this chat, on this device">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Disappearing messages">{VANISH_OPTIONS.map(option => <button key={option.key} type="button" aria-pressed={look.vanish === option.key} onClick={() => onLook({ vanish: option.key })} className={cn(chip, look.vanish === option.key && "bg-gradient-vyzun border-transparent text-primary-foreground")}>{option.label}</button>)}</div>
          </Row>
          <Row icon={<ShieldCheck className="h-4 w-4" />} label="Privacy & safety" hint="They are never told about any of these">
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={onRestrict} className={cn(chip, "flex items-center justify-center gap-1.5")}><EyeOff className="h-3.5 w-3.5" />{restricted ? "Unrestrict" : "Restrict"}</button>
              <button type="button" onClick={onBlock} className={cn(chip, "flex items-center justify-center gap-1.5 text-destructive")}><Ban className="h-3.5 w-3.5" />{blocked ? "Unblock" : "Block"}</button>
              <button type="button" onClick={onReport} className={cn(chip, "flex items-center justify-center gap-1.5")}><Flag className="h-3.5 w-3.5" />Report</button>
            </div>
          </Row>
          <Row icon={<Images className="h-4 w-4" />} label="Shared media" hint={shared.length ? `${shared.length} shared in this chat` : "Reels and Aura Cards shared here will show up in this list"}>
            {shared.length > 0 && <ul className="grid gap-1.5">{shared.map(item => <li key={item.id}>{item.reelId
              ? <Link to="/reels" search={{ reel: item.reelId }} className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2 text-sm"><span className="min-w-0 truncate font-semibold">{item.label}</span><span className="shrink-0 text-[11px] text-muted-foreground">{item.detail}</span></Link>
              : <span className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2 text-sm"><span className="min-w-0 truncate font-semibold">{item.label}</span><span className="shrink-0 text-[11px] text-muted-foreground">{item.detail}</span></span>}</li>)}</ul>}
          </Row>
        </div>
      </div>
    </div>
  );
}

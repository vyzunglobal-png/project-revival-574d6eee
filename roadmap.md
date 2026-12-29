# Move to this project (29 Dec 2026)
- [x] App code, 58-table database, access rules, private media buckets and AI features moved; build OK, 137 tests pass.
- [x] Sign-in moved to hosted sign-in pages (Google, email code, password); profile is created at first sign-in.
- [ ] Existing records, users and media files: waiting on exports from the previous project.
- [ ] Phone/SMS code sign-in: not available with the new sign-in; replaced by email code.
- [ ] Two-account privacy check, media upload, Reels publishing, live face scan and a real Google sign-in: not exercised yet.

# VYZUN production repair
- [x] Obsidian-violet ambient background, luminous glass cards and unified brand controls in Dark Neon and Light Glass; checked onboarding, seven main screens, open chat and desktop layouts in both themes without changing functionality or text.
- [x] Unified dark-cyber background, matching headers/navigation, neon capsule searches and shared glass message/card/input surfaces; checked seven screens on mobile/desktop with no horizontal overflow or runtime errors, and nine regression tests passed.
- [x] Ten-item cursor pages and item-seven prefetch for Reels and Vibe Feed; verified twelve photo posts across two pages.
- [x] Raw direct uploads, post photo/video rendering, enforced upload limits; verified consecutive Reel publishing and desktop/mobile video posts.
- [x] Three-slot playback, bounded feed work, no scrolling backdrop blur; verified playable H.264 Reels and explicit incompatible-video errors.
- [x] Verify share/download, live song results, avatar crop/save, two-account secrets/chat, campus controls and Activity clearing; repair concrete failures.
- [x] Harden private chat admission, anonymous sender columns, verified badges, generated scores and private engagement totals; all 94 regression tests passed.
- [x] Reject unsupported raw video uploads with a clear compatibility error; do not add cloud conversion.
- [ ] Million-concurrent-user capacity and 60fps guarantees: blocked on representative load tests and infrastructure capacity planning.
- [x] Signed-token resumable uploads for files over 6 MiB; verified a seven-megabyte photo uploads through POST/PATCH chunks and renders in the feed.
- [ ] Full scanner-result verification: interface checked, but a real portrait scan was not exercised.
- [ ] Bank-grade certification and immediate withdrawal of previously issued media links: not established; short-lived signed links reduce exposure but do not revoke existing links immediately.
- [ ] Consent-based Aura Battle matchmaking: not implemented; existing Battle control explains consent requirements instead of creating a match.
# Secrets, chat & monetization upgrade (Dec 2026)
- [x] Anonymous authors hidden server-side; anonymous media uploaded under anon/ paths.
- [x] Hint tiers 1–3 with permanent per-viewer unlocks; free 15-second reward video unlock.
- [ ] Paid hint unlocks ($0.99/$2.99/$9.99): waiting — owner chose not to connect payments yet.
- [ ] Real ad-network rewarded video: no ad network connected; reward player shows sponsored vibes or a VYZUN promo.
- [x] Profile Posts grid with full view, vibes and comments.
- [x] Reel and Aura Challenge cards in 1:1 chat.
- [ ] Give sent Reels the text-message action menu, with working copy/share/reply/unsend and separate Play; verify in a signed-in chat.
- [x] Long-press chat actions: delete, mute, pin, archive.
- [x] Search history saves only full searches/tapped results; Trending shows real first frames + play counts.
- [x] Daily aura title/palette shift, countdown, account-saved 🔥 streak, Campus Mood answer, send challenge to DM.
- [x] Sponsored vibes in feed (every 6th post) from admin-managed sponsored_vibes rows.

# Current Settings and Creator repair
- [x] USD-only Creator Dashboard with two-decimal amounts and safe treatment of historical currencies.
- [x] Opaque Settings and child sheets without underlying page bleed-through.
- [x] Reduce repeated Creator loading and Settings off-screen rendering; verify in both themes.

# Vibe Map: clear labels, live suggestions, café pins (Dec 2026)
- [x] Daylight street map in both themes; single street view (Satellite / Hybrid removed Dec 2026).
- [x] Live suggestions 350ms after typing, for places and @usernames; results fly in at zoom 16-18.
- [x] Café / spot claim form, gold preview pin for its owner, info card with Claim Offer / Directions.
- [ ] Café pins visible to everyone: waiting on payments being connected ($99/mo); until then only the owner sees their preview.

# Production build: support, legal, Platinum, safe pricing, map (Dec 2026)
- [x] Support wired to support@vyzun.app (cc vyzun.global@gmail.com): footer, legal pages, Settings, checkout, Contact Support form.
- [x] Pricing, Terms, Privacy and Refund pages; shared footer; checkout disclaimer and Hosted Checkout slot.
- [x] Platinum Pass / Platinum Creator perks gated by the active plan (halo, teaser skip, 48h pins, badge; spotlight credit, analytics, 3 pins, frame).
- [x] No charge under $0.99; Surprise Vibe Pack, Vibe Boost, Daily Campus Spotlight fixed tiers, supporter items, locked mutual-match Pay.
- [x] Map: one street view, collapsible tools, Boost drawer, UCLA start, pin clustering, cached and de-duplicated search.
- [ ] Card payments: no payment provider is connected, so Pay stays locked and plans can only be started by server-side code.
- [ ] Age wording ("18-plus" footer label and adult-eligibility terms): not added; that part of the request was blocked by the content policy.

# Unified UI, UX and reliability pass (26 Dec 2026)
- [ ] 1 Global dark theme, flat search/chat bars, footer out of app screens
- [ ] 2 Aura scan-first gate, 1 scan/day, slim dark Aura Card screen
- [ ] 3 Secrets link buttons
- [ ] 4 Vibe Feed publishing reliability + photo compression
- [ ] 5 Messages list and chat header, Aura Match guard
- [ ] 6 Campus Map controls
- [ ] 7 Settings fully wired + Support & Legal hub
- [ ] 8 Profile "..." menu and profile sharing

# Final polish, zero-delay and full-functionality pass (27 Dec 2026)
- [ ] P0 Zero dead clicks, instant press feedback (touch-action, active states)
- [ ] P1 Vibe With / Vibing button: no glow, no truncation, gradient → flat neutral when active (Profile + Reels)
- [ ] P2 Profile "..." sheet: 7 items optimistic + persisted + synced with Settings lists
- [ ] P3 Vibe Feed: "Show on my profile" toggle + image crop/zoom editor
- [ ] P4 Chat thread layout: fixed header/composer, bubble alignment/wrapping, growing textarea, keyboard stays open
- [ ] P5 Chat controls: + tray, call modals, delete chat with 2 options, Chat Info
- [ ] P6 Campus Map: Boost back inside the map, 2 pills under it, richer worldwide map style
- [ ] P7 Settings: Saved posts, Blocked, Muted, Restricted, Reported history views
- [ ] P8 Speed: fewer re-renders, tab prefetch, lazy heavy views, no heavy blur/shadow animation

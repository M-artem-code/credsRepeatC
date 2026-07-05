# v0-max prompt used

Build a complete project named CODEX-v0.

Use Next.js App Router, React, TypeScript, Tailwind CSS, and lucide-react. Create a sparse, premium, black AI-builder product interface with a CODEX-v0 auth flow and dashboard. Keep the UI close to a modern v0-style dark developer tool: pure black background, tiny white custom mark, subtle dark panels, thin gray borders, blue accent links and focus states, compact form widths, and lots of negative space.

Required screens:

1. Email signup screen with top-left CODEX-v0 mark, top-right Sign In, centered circular C0 badge, email input, Continue with Email, blue referral strip, Google/GitHub/Apple social buttons, Show other options, account link, and legal footer.
2. OTP verification screen with six square inputs, auto-advance, paste, Backspace navigation, Use a Different Email, and preserved email copy.
3. Loading screen with spinner and automatic redirect to dashboard.
4. Dashboard with 300px sidebar, workspace header, New Chat, search, nav items, Favorites, Recent Chats, CX 2.0 promo, account row, centered heading, and prompt composer with plus, model selector, project selector, and mic button.

Interactions:

- Validate email.
- Social auth and Sign In skip to loading.
- Completing OTP moves to loading.
- New Chat and Enter create a recent chat from composer text or Untitled chat.
- Shift+Enter inserts a newline.
- Search filters recent chats.
- Model menu contains CODEX Max, CODEX Pro, CODEX Mini.
- Project menu contains Personal, Work, Research.
- Mobile collapses the sidebar into a drawer.

Implementation constraints:

- No backend, auth provider, database, analytics, external image assets, or paid APIs.
- Keep all UI self-contained with Tailwind classes.
- Use accessible labels on icon-only controls.
- Make the app runnable with npm install and npm run dev.

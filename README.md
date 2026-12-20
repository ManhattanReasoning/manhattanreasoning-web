# manhattanreasoning.com — site v2

Static, no-build site: `index.html` (the scrolling landing page) and
`research.html`. Off-white, Helvetica (per `instructions/instructions.md`).
`careers.html` is only a redirect stub to the homepage, kept so old links and
printed QR codes still resolve.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(A server is needed because the hero fetches `data/routing.json`; `file://` won't.)

## What's real

- **Hero routing field** — `data/routing.json` is extracted from the routed
  nextpnr `.config` of the actual `cloud_fpga_soc` build (VexRiscv + LiteEth on
  an ECP5-85F): 20,228 directional span-wire PIPs. `js/routing-viz.js` treats
  the wires' shared tile endpoints as a graph and continuously propagates
  "signals" (BFS frontiers) along it — the circuit re-routes itself forever,
  bleeding into the off-white page via a radial mask (no container). Moving the
  cursor injects current at the nearest node. Regenerate `routing.json` after a
  new build with the extractor alongside `Projects/Cloud_FPGA/firmware/base/viz/`
  tooling (see `render_routing.py`).
- **Code snippets** — match the real `manhattan_reasoning_gym` API
  (`mrg.RegisterMap`, `mrg.cloud.App`, `mrg.Sandbox`).
- **Terminal** — replays a real `mrg run` session, including
  "warming up the flip-flops…".

## The research page

`research.html` is the Fall 2026 research vision paper, set for the web. It
carries no design system of its own — it links `css/style.css` and `js/main.js`
like every other page, and adds only `css/research.css` (reading column, section
rail, figure plates) and `js/research.js` (rail scroll-spy, reading progress,
figure zoom).

The figures in `assets/figures/` are vector exports of the paper's TikZ/pgfplots
sources, generated from the paper's LaTeX repo, not edited here — regenerate
them there and copy the results across. The built PDF is not published: its
text and Figure 5 state how many boards there are. Add it back (and the links
to it in `research.html`) only once it's rebuilt without the count.

## Membership pages

Three small pages where Stripe sends the browser at the end of a membership
step. The API server chooses them through its `BILLING_*_URL` settings; nothing
on this site links to them, and they carry `noindex`.

| Page | Reached after | Server setting |
| --- | --- | --- |
| `membership-success.html` | paying in Stripe Checkout | `BILLING_SUCCESS_URL` |
| `membership-cancelled.html` | leaving Checkout without paying | `BILLING_CANCEL_URL` |
| `membership-billing.html` | leaving the Stripe billing portal | `BILLING_PORTAL_RETURN_URL` |

They are static: they cannot tell who the visitor is or whether the payment
went through, so the copy only says what to do next in the terminal. None of
them states a price. They share `css/style.css` (the `.notice` rules) and
`js/main.js`, like every other page.

## Before going live

1. **Beta form**: create a form at [formspree.io](https://formspree.io), then
   replace `YOUR_FORM_ID` in `index.html`. Until then, submitting falls back to
   a pre-filled email to hello@manhattanreasoning.com.
2. **Docs link** points at `docs.manhattanreasoning.com`.

## Deploy (GitHub Pages)

Push this directory to the repo and enable Pages (Settings → Pages → deploy
from branch, root). For the apex domain, add a `CNAME` file containing
`www.manhattanreasoning.com` and set the DNS records per GitHub's docs.

## Test hooks

`?nofx` disables animations and vh-sizing (for screenshots);
`?nofx&scrolled` also forces the collapsed turnstile nav.

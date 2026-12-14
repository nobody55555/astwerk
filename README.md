# Astwerk

**Grow a fractal tree in your browser.** Change the branching angle, watch the crown open, then turn up the wind. Astwerk generates the branches from a seed and draws the scene on a 2D canvas. Switch from dusk to cherry blossom without losing the shape you just grew.

[Quick start](#quick-start) · [Deutsch](#deutsch) · [Gallery](#gallery) · [How it works](#how-it-works) · [MIT](LICENSE)

![Astwerk on desktop. Pink blossoms frame a branching tree at dusk, with the German controls on the right.](screenshots/tree-grown.png)

## Quick start

Use **Node.js 24** with npm and a modern browser. The interface is in German. The tree editor works without an account, API key or external database.

```sh
git clone https://github.com/nobody55555/astwerk.git
cd astwerk
npm ci
npm run dev
```

Open [http://localhost:8080](http://localhost:8080). The development server listens on all interfaces and requires port 8080 to be free. Use the npm scripts so the checked-in [app settings](.grok/app-env.json) load before Vite starts.

**Try this first.** Set **Tiefe** to 4 to see the branching pattern. Increase **Winkel** to open the crown, then raise **Tiefe** to 8. Choose **Kirsche** and **Beides** to add leaves and blossoms. Click **Neu wachsen** when you want a new shape.

## Deutsch

Astwerk ist ein interaktiver Fraktalbaum. Nach dem Start mit den [Befehlen oben](#quick-start) öffnest du [localhost:8080](http://localhost:8080). Verändere den Winkel und beobachte, wie die Krone breiter wird. Mit **Neu wachsen** ziehst du eine neue Saat. Die bisherige Form bleibt erhalten, solange du nur Wind, Farben oder den Kronenschmuck änderst.

Die Einstellungen und die vollständige Saat bleiben in diesem Browser gespeichert. Auf dem Smartphone kannst du die Bedienelemente unter dem Baum separat scrollen.

## Controls

| Label in the app | Range or choices | Effect |
| --- | --- | --- |
| Neu wachsen | New seed | Generates a new tree and replays its growth. |
| Winkel | 12°–70° | Sets the spread between branches. |
| Tiefe | 4–10 | Sets the number of recursive branching levels. |
| Länge | 58–78% | Sets the base length of a child branch relative to its parent. |
| Wind · Energie | 0–100 | Moves the outer twigs more than the trunk. |
| Palette | Dämmerung, Mooslicht, Tusche, Kirsche, Bernstein | Changes the sky, light, wood and foliage together. |
| Krone | Ohne, Blätter, Blüten, Beides | Shows bare branches, leaves, blossoms or both. |

Astwerk honours the browser’s reduced-motion preference. It skips the two-second growth animation and holds the wind still.

## Gallery

<table>
  <tr>
    <td width="77%"><img src="screenshots/tree-kirsche.png" alt="Desktop view of the Kirsche palette with green leaves and pink blossoms against a purple sky"></td>
    <td width="23%"><img src="screenshots/tree-mobile-grown.png" alt="Mobile view with the same tree above a scrollable control panel"></td>
  </tr>
  <tr><td>Kirsche · leaves and blossoms</td><td>Mobile layout</td></tr>
</table>

[Leaves only](screenshots/tree-leaves.png) · [Leaves and blossoms](screenshots/tree-both.png) · [All screenshots](screenshots/)

## How it works

A seeded random generator gives each fork small variations in angle and length. Every non-terminal branch splits in two. At intermediate levels there is a 30% chance of a shorter third branch. With the default seed `20261004`, angle 27°, depth 8 and length 70%, the generator produces **791 branch segments and 420 tips**.

The canvas rebuilds the branch model only when the seed, angle, depth or length changes. Wind and colour changes reuse that model. A resize observer keeps the drawing fitted to its container. The browser stores the parameters under `astwerk-v1` in local storage. The short **Saat** label shows only the first six hex digits, so keep the full stored seed to reproduce a tree.

### Tech stack

| Layer | Technology | Entry point |
| --- | --- | --- |
| Tree model and rendering | TypeScript, Canvas 2D, requestAnimationFrame | [tree.ts](src/lib/tree.ts) · [palettes.ts](src/lib/palettes.ts) |
| Controls and layout | React 19, Tailwind CSS 4, Lucide | [astwerk.tsx](src/components/astwerk.tsx) · [styles.css](src/styles.css) |
| Routing and app shell | TanStack Start and Router | [Index route](src/routes/index.tsx) · [Root](src/routes/__root.tsx) |
| Build and deployment | Vite 8, Nitro, Vercel preset | [vite.config.ts](vite.config.ts) |
| Web manifest, install guide and Open Graph tags | Vite plugin and Nitro middleware | [Development](scripts/grok-pwa-plugin.mjs) · [Deployment](server/middleware/grok-pwa.ts) |

## Development

| Command | Purpose |
| --- | --- |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the Node test suites for the project scripts and supporting libraries. |
| `npm run build` | Build the Vercel output and run the migration step. |
| `npm run preview` | Preview the build at [127.0.0.1:8081](http://127.0.0.1:8081). |

The [migration script](scripts/migrate.mjs) skips database work when `DATABASE_URL` is unset. Leave it unset for a local tree preview. The build regenerates `.vercel/output/`. Keep that directory out of version control.

For rendering changes, compare the desktop and mobile layouts with the [reference screenshots](screenshots/). Include the full seed and settings in a [bug report](https://github.com/nobody55555/astwerk/issues).

## License

Astwerk is available under the [MIT License](LICENSE). Bundled third-party components retain their own licence notices.

# Vest-Clipped Wearable Radiation Safety Alert System — Digital Operational Manual

**Group 4 – BET-NDT** · Technological University of the Philippines – Taguig  
**Technical Adviser:** Engr. Enrico M. Tungcul

## Development

```bash
npm install
npm run dev
npm run build
npm test
```

## Editing Content

All manual text, part names, specs, steps, and hotspot coordinates live in `src/data/*.ts`:
- **Edit text:** Update the corresponding file in `src/data/` (e.g., `src/data/procedure.ts`, `src/data/components.ts`).
- **Replace photos/figures:** Drop `.webp` or `.svg` files in `public/images/figures/` or `public/images/steps/` and update the `src` path in `src/data/figures.ts` or `src/data/procedure.ts`.
- **Adjust hotspot coordinates:** Open `/system?edit=hotspots`, click the target location on the figure, and paste the logged `{ x, y }` percentages into `src/data/figures.ts`.
- **Add a section:** Add an entry in `src/data/navigation.ts`, create a page in `src/pages/`, and register the route in `src/App.tsx`.

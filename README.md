# Studio Sant’Agata

An independent, non-commercial Lamborghini fan experience built with React, Three.js, React Three Fiber and Vite. Not affiliated with Lamborghini.

## Run and deploy

Node 20+: `npm install`, `npm run dev`. Run `npm run build` and publish the generated `dist` directory to GitHub Pages (relative asset paths are configured). No backend or API key required.

## Model and rights

“Lamborghini Revuelto” by DreamCar, source: https://www.get3dmodels.com/vehicles/lamborghini-revuelto/ . The source lists the asset as Creative Commons Attribution-NonCommercial, without specifying a version. The application modifies the paint material at runtime; the GLB is otherwise unmodified. Source page attribution and licensing claims have not been independently verified against the original creator, and vehicle design and trademark rights are separate. Verify provenance, the exact license/version and all underlying rights before any redistribution or publication. Do not use commercially without necessary permission. The asset is large (~54 MB); it is loaded only when the showroom is mounted.

The other vehicles are archive entries, not 3D models. Edit `src/data.ts` and add appropriately licensed assets and their material mappings to extend the collection. The current viewer is configured for the supplied Revuelto's paint material; new models need their own paint material mapping, orientation and camera calibration.

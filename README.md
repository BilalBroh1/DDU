# 296 GT3 driver display unit

A browser simulation of a physical sim racing display built in collaboration with an electrical engineer. The layout follows the Bosch dashboard in the Ferrari 296 GT3. The rotating enclosure uses measurements from the three-piece housing.

## Run locally

Open `index.html` in a modern browser. The built preview is included and runs offline. For GitHub Pages, publish the repository root.

- Drag the RPM slider between 1,000 and 8,000. The shift prompt appears at 7,400 RPM.
- Use **Shift up** and **Shift down** to select neutral or gears 1 through 6. Shifting between forward gears preserves speed within the simulated idle and rev limits.
- Drag the model or focus it and use the left and right arrows. Use **Pause** or **Spin** to control rotation. Without WebGL 2, the dashboard still works beside a still image.

## Source

`display.js` defines the self-contained `<race-display>` element. It draws the dashboard on a canvas and dispatches a `telemetry` event whenever it changes. The model in `model.js` uses the same canvas as a live texture. `turntable.js` handles lighting and rendering. `preview.js` connects the viewer controls.

The speed ratios and LED thresholds are illustrative. Secondary readings are static examples. This simulation contains no embedded firmware, vehicle connection or live telemetry feed.

## Rebuild the 3D preview

With Node.js 20 or later installed, run these commands in the directory containing `package.json`.

```sh
npm ci
npm run build
```

This rebuilds `preview.bundle.js` from the viewer source and Three.js. Changes to `display.js` and `index.html` take effect on refresh. The Three.js license is in `THREE-LICENSE.txt`.

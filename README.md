# Watercolor map study

This is a standalone MapLibre prototype for comparing a watercolor + hillshade direction for Petassos.

From the repository root, serve the folder over HTTP so the local stylesheet can load:

```bash
python3 -m http.server 4173 --directory map
```

Then open <http://localhost:4173>. The map uses the local `style-watercolor.json` stylesheet, the no-key watercolor demo tiles from [MapLibre demotiles](https://github.com/maplibre/demotiles), global AWS Terrain Tiles relief, and OpenFreeMap street data.

The main selector page is at <http://localhost:4173/>. The standalone watercolor reference view remains available at <http://localhost:4173/watercolor.html>.

The main selector includes pencil, risograph, and topo-relief comparison presets. These are MapLibre-native studies only; they are not rendered by ezu.

It also includes a local Aquarelle-inspired preset. The exact MapTiler-hosted Aquarelle style reads its key from the git-ignored `config.local.js`; do not commit that file. A URL query key (`?maptilerKey=YOUR_KEY`) is also supported as a fallback.

The main selector also exposes the current MapTiler catalog variants used here: Streets, Base, Outdoor, Satellite, Hybrid, Topo, Landscape, Ocean, Winter, Dataviz, Backdrop, Aquarelle, Voyager, Toner, and OpenStreetMap.

`Processed watercolor` uses the pragmatic production approach from the Wet Dog Weather discussion: a pigment-like palette plus a repeating generated paper texture installed as a MapLibre `fill-pattern` layer on a world polygon. Because the texture is attached to map geometry rather than the viewport, it moves with pan and zoom while map interaction stays live.

`Watercolor randonnée` adds the local hiking-map treatment: brighter pigment colors and a visible dashed trail layer for `path` and `track` features.

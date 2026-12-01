// Copied from the production frontend's @mapbox/maki marker treatment.
const makiIcons = {
  restaurant: '<path d="M3.5,0l-1,5.5c-0.1464,0.805,1.7815,1.181,1.75,2L4,14c-0.0384,0.9993,1,1,1,1s1.0384-0.0007,1-1L5.75,7.5c-0.0314-0.8176,1.7334-1.1808,1.75-2L6.5,0H6l0.25,4L5.5,4.5L5.25,0h-0.5L4.5,4.5L3.75,4L4,0H3.5z M12,0c-0.7364,0-1.9642,0.6549-2.4551,1.6367C9.1358,2.3731,9,4.0182,9,5v2.5c0,0.8182,1.0909,1,1.5,1L10,14c-0.0905,0.9959,1,1,1,1s1,0,1-1V0z"/>',
  beach: '<path d="M5.3608,1.67l-.01,4.02a4.4523,4.4523,0,0,0-1.1-.11c-.37.1-.74.63-1.1.76A4.2019,4.2019,0,0,1,5.3608,1.67Zm2.41-.64,2.03,3.45a3.1832,3.1832,0,0,1,.84-.61c.36-.1.94.17,1.34.11A4.2018,4.2018,0,0,0,7.7708,1.03ZM1.0008,13h13c-.66-.66-2.64-1.11-4.34-1.33l-1.87-7c.52-.05,1.15.03,1.53,0l-2.11-3.6h-.01a6.1743,6.1743,0,0,0-.7.14,4.3792,4.3792,0,0,0-.64.22l-.01,4.15c.35-.17.84-.54,1.3-.74l1.8,6.74c-.58-.05-1.09-.08-1.45-.08C6.0308,11.5,2.0008,12,1.0008,13Z"/>',
  landmark: '<path d="M12.5,12H12v-.5c0-.3-.2-.5-.5-.5H11V6h1l1-2c-1,.1-2,.1-3,0C9.2,3.4,8.6,2.8,8,2V1.5C8,1.2,7.8,1,7.5,1S7,1.2,7,1.5V2C6.4,2.8,5.8,3.4,5,4,4,4.1,3,4.1,2,4l1,2h1v5c0,0-.5,0-.5,0-.3,0-.5.2-.5.5V12H2.5c-.3,0-.5.2-.5.5V13h11v-.5c0-.3-.2-.5-.5-.5zM7,11H5V6h2V11zM10,11H8V6h2V11z"/>',
  mountain: '<path d="m7.5 1c-.3 0-.4.2-.6.4l-5.8 9.5c-.1.1-.1.3-.1.4 0 .5.4.7.7.7h11.6c.4,0,.7-.2.7-.7,0-.2,0-.2-.1-.4l-5.7-9.5c-.2-.2-.4-.4-.7-.4zm0 1.5 3.3 5.5h-.8l-1.5-1.5-1,1.5-1-1.5-1.5 1.5h-.9z"/>',
};

// Naive Icons (MIT), tested here on the mountain and restaurant markers.
const naiveIcons = {
  mountain: '<g transform="scale(0.3125)" fill="white" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.8 36.48 L17.28 15.36 L24 25.92 L30.72 13.44 L43.2 36.48 Z"/><path d="M30.72 13.44 L34.08 18.72 L31.68 17.76 L29.76 19.68 L28.32 17.76 Z" stroke="none"/><path d="M17.28 15.36 L19.68 19.2 L17.76 18.24 L16.13 20.16 L14.98 18.72 Z" stroke="none"/><path d="M30.72 13.44 L30.72 7.2" stroke-width="2"/><path d="M30.72 7.2 L36.96 9.12 L30.72 11.04 Z" stroke="none"/></g>',
  restaurant: '<g transform="scale(0.3125)" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8 L13 16 C13 20 19 20 19 16 L19 8"/><path d="M16 8 L16 40" stroke-width="4"/><path d="M10 8 L10 14 M22 8 L22 14" stroke-width="2.5"/><path d="M31 8 L31 40"/><path d="M31 8 C37 12 37 22 31 24 Z" fill="white"/></g>',
};

// Doodle Icons (MIT): white hand-drawn strokes for the visual comparison.
const doodleIcons = {
  landmark: '<g transform="scale(0.3125)" fill="none" stroke="white" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M 24 6 C 32 6, 38 12.2, 38 20 C 38 28, 28.5 35.6, 24 42 C 19.5 35.6, 10 28, 10 20 C 10 12.2, 16 6, 24 6 Z"/><path d="M 24 14.6 C 27.1 14.5, 29.1 16.5, 29 19.6 C 28.9 22.6, 26.9 24.5, 24 24.4 C 21.1 24.3, 19.2 22.4, 19.2 19.5 C 19.2 16.6, 21.2 14.7, 24 14.6 Z"/></g>',
  restaurant: '<g transform="scale(0.3125)" fill="none" stroke="white" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M 8.5 24 C 13.5 18.6, 18.6 13.6, 24 9 C 29.4 13.6, 34.5 18.6, 39.5 24"/><path d="M 12 21.5 C 11.6 27.5, 11.7 33.6, 12.2 39.5 C 20 40.3, 28 40.2, 35.8 39.5 C 36.3 33.6, 36.4 27.5, 36 21.5"/><path d="M 20.5 39.5 C 20.3 35.7, 20.4 32.3, 21 29.5 C 23 29.2, 25 29.2, 27 29.5 C 27.6 32.3, 27.7 35.7, 27.5 39.5"/></g>',
};

function svgUrl(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function placeMarkerUrl(icon, color, markerStyle = 'circle') {
  const pictogram = makiIcons[icon] ?? makiIcons.restaurant;
  if (markerStyle === 'information') {
    return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 40 40"><defs><filter id="marker-shadow" x="-25%" y="-25%" width="150%" height="170%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.25" flood-color="#4b3b32" flood-opacity="0.28"/></filter></defs><g filter="url(#marker-shadow)" fill="${color}" stroke="white" stroke-width="0.5" paint-order="stroke" transform="translate(4.5 4.5) scale(1.8)">${pictogram}</g></svg>`);
  }
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 40 40"><defs><filter id="marker-shadow" x="-25%" y="-25%" width="150%" height="170%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.25" flood-color="#4b3b32" flood-opacity="0.28"/></filter></defs><circle filter="url(#marker-shadow)" cx="20" cy="20" r="14.5" fill="${color}" stroke="white" stroke-width="2"/><g fill="white" transform="translate(9.875 9.875) scale(1.35)">${pictogram}</g></svg>`);
}

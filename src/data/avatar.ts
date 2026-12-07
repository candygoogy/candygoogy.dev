// The site icon's crop. At 16 to 48px a wide avatar turns into a blur, so the
// small icons can zoom in on its subject. A crop only fits the picture it was
// chosen for, so it's tied to that picture's SHA-256: for any other avatar,
// scripts/icons.mjs uses the whole image and the build warns, until this is
// updated.
//
// Read by scripts/icons.mjs (Node runs this file directly, so it has to
// stay plain data).

export const avatarCrop = {
  // SHA-256 of the image file as GitHub serves it.
  sha256: "d09312863fb6213eb50bf075b0223b0dbc97f6098674f62e9ab0a9d8a9c147dc",
  // SHA-256 of the committed fallback JPEG (src/assets/avatar.jpg), which
  // differs when GitHub serves a PNG.
  fallbackSha256:
    "10fcf286df02131c7d5acedaf12f95dba60e592b6151b637a7206e73af98db5a",
  // Centre of the crop, as a share of the width and the height.
  focus: { x: 0.5, y: 0.5 },
  // 1 is the whole image; larger values zoom in on focus.
  zoom: 1,
};

---
name: mobile-video-editor
description: Use for mobile video timeline editing, clip trimming/splitting/reordering, audio, captions, preview, rendering, and export.
---
# Mobile Video Editor
- Start with working basics: import, preview, trim, split, reorder, audio mute/volume, and export.
- Design touch-friendly timeline, clear playhead, snapping, zoom, trim handles, undo/redo.
- Define supported formats, resolutions, frame rates, and audio behavior explicitly.
- Treat rendering as async work with progress, errors, storage checks, and cancellation where feasible.
- Avoid loading full-resolution video into memory; profile and use suitable native codecs/libraries.
- Handle rotation metadata, variable frame rate, multiple audio tracks, missing files, low storage, and interrupted exports.
- Never claim an export succeeded until the file exists and can be reopened with expected duration and dimensions.

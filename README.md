大阪散步日和 — Next.js 16

Use Node 22 and npm ci, then npm run dev. Run npm run build for static output in out/. Serve from the domain root. Edit app/data.js for the itinerary and app/Map.js for schematic positions. Times are local and estimates. Confirm the cruise guide and departure on site.

Version 2: 16–22 March 2027
- Schedule: app/data.js, illustrative route coordinates: app/Map.js.
- English and etiquette content: app/lessons.js. UI and Web Speech API playback: app/Guide.jsx.
- Uses the browser's English voice, preferring en-US. Voice availability and offline synthesis depend on device settings. No recording and no API key.
- The optional standalone HTML uses the same components with embedded artwork. Google Maps and external information require a connection.
- The Thursday cruise is tentative. All examples in the English lessons are hypothetical.

// Only show a download link when Apple's public catalog lists this exact game.
// Neither this request nor the download link uses the visitor's URL or game code.
async function checkAvailability() {
  const id = 6849520355;
  try {
    const response = await fetch('https://itunes.apple.com/lookup?id=' + id + '&country=us', {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return;
    const { results } = await response.json();
    if (!Array.isArray(results) || !results.some(app =>
      app.trackId === id && app.bundleId === 'com.lanedark.game' && app.kind === 'software'
    )) return;
    document.getElementById('iphone-soon').hidden = true;
    document.getElementById('iphone-live').hidden = false;
  } catch {
    // Offline, filtered and slow connections keep the static announcement.
  }
}
checkAvailability();

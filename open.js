// The code stays in the URL fragment. Only a deliberate tap sends it to the app.
const duel = document.querySelector('main').dataset.kind === 'duel';
const openApp = document.getElementById('launch');
const message = document.getElementById('message');
const display = document.getElementById('code');
function showLink() {
  const match = duel ? /^#code=([A-HJ-NP-Z2-9]{8})$/i.exec(location.hash)
                     : /^#t=([A-Za-z0-9_-]{16,64})$/.exec(location.hash);
  if (!match || location.search) {
    display.textContent = '';
    openApp.hidden = true;
    openApp.removeAttribute('href');
    message.textContent = 'This link is incomplete or invalid. Ask the sender for a new link.';
    return;
  }
  const code = duel ? match[1].toUpperCase() : match[1];
  openApp.href = 'lanedark://' + (duel ? 'duel' : 'replay') + '?code=' + code;
  openApp.hidden = false;
  message.textContent = duel
    ? 'Open Lanedark on your iPhone or iPad, or enter this code in Battle a friend. Invites expire after ten minutes. Your friend must still be online.'
    : 'Open Lanedark on your iPhone or iPad, or paste this code in Replays. The game will check whether the battle is still available.';
  display.textContent = code;
}
window.addEventListener('hashchange', showLink);
showLink();

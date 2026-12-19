const bridges = document.querySelectorAll('.bridge');
const result = document.getElementById('result');
const reset = document.getElementById('reset');
const instructions = [...result.childNodes];
let lastBridge;
for (const bridge of bridges) {
  bridge.addEventListener('click', () => {
    lastBridge = bridge;
    for (const other of bridges) other.disabled = true;
    bridge.classList.add('gone');
    result.textContent = bridge.dataset.side === 'left'
      ? 'That was your knight. The skeletons made it across.'
      : 'Three skeletons in the river. Your knight made it across.';
    reset.hidden = false;
    reset.focus({preventScroll: true});
  });
}
reset.addEventListener('click', () => {
  for (const bridge of bridges) {
    bridge.disabled = false;
    bridge.classList.remove('gone');
  }
  result.replaceChildren(...instructions);
  reset.hidden = true;
  lastBridge.focus({preventScroll: true});
});

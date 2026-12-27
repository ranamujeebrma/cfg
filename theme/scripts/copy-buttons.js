/** Copy buttons inside blog posts: each button holds its text in data-copy. */
const live = document.createElement('p');
live.className = 'sr-only';
live.setAttribute('role', 'status');
document.body.append(live);

async function write(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and pages without clipboard permission.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  }
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy]');
  if (!button || button.dataset.busy) return;
  const message = (await write(button.dataset.copy)) ? 'Copied' : 'Not copied';
  live.textContent = message;
  // The last text inside the button is its visible label: "Copy", or the small letter under a script one.
  const label = button.querySelector('small') ?? button;
  const before = label.textContent;
  button.dataset.busy = 'yes';
  label.textContent = message;
  setTimeout(() => {
    label.textContent = before;
    delete button.dataset.busy;
  }, 1400);
});

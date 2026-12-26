/** Small helpers shared by the studio and the card maker. */
export const $ = (id) => document.getElementById(id);

/** Interface text for the current language, written into the page by ToolArea.astro. */
export const T = JSON.parse($('tool-text').textContent);

/** Resolves once the script font stylesheet, which loads without blocking the page, is ready. */
const sheet = $('script-fonts');
export const fontsReady =
  !sheet || sheet.media !== 'print'
    ? Promise.resolve()
    : new Promise((done) => {
        sheet.addEventListener('load', done, { once: true });
        sheet.addEventListener('error', done, { once: true });
      });

let timer;
export function toast(message) {
  const box = $('toast');
  box.textContent = message;
  box.classList.add('on');
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.remove('on'), 2200);
}

export async function copy(text, name) {
  if (!text.trim()) return toast(T.tool.empty);
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Older browsers and pages without clipboard permission.
    const area = document.createElement('textarea');
    area.value = text;
    area.style.cssText = 'position:fixed;opacity:0';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    if (!copied) return toast(T.tool.failed);
  }
  toast(T.tool.copied.replace('{name}', name));
}

const toBlob = (canvas) =>
  new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Empty image'))), 'image/png'),
  );

export async function saveImage(canvas, filename) {
  try {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(await toBlob(canvas));
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 9000);
  } catch {
    toast(T.tool.failed);
  }
}

export async function copyImage(canvas) {
  try {
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': toBlob(canvas) })]);
    toast(T.tool.imageCopied);
  } catch {
    toast(T.tool.failed);
  }
}

/** Marks the button that holds `value` as pressed and the rest of its group as not pressed. */
export const press = (id, value) =>
  document
    .querySelectorAll(`#${id} button`)
    .forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.v === String(value))));

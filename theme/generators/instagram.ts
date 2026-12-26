/** Instagram cursive generator: a profile, a caption, a story and a Facebook intro, each with its own live count. */
import { copy, toast } from 'theme/scripts/dom.js';
import { newCanvas } from './ink';
import { byId, download, escape, find, findAll, start } from './kit';
import { convert, insert, oneBox, part, safe, size } from './social';

type Settings = {
  /** The words in the box, which belong to the current view. */
  text: string;
  bio: string;
  name: string;
  handle: string;
  caption: string;
  story: string;
  view: string;
  style: string;
  which: string;
  ground: string;
  font: string;
};

const style = (s: Settings, text: string) => part(s.style, s.which, text);

/** What each view turns into text, with its limit. */
const outputs: Record<string, { label: string; max: number; make: (s: Settings) => string }> = {
  profile: { label: 'Bio', max: 150, make: (s) => style(s, s.bio) },
  caption: { label: 'Caption', max: 2200, make: (s) => style(s, s.caption) },
  story: { label: 'Story text', max: 0, make: (s) => safe(s.style, s.story) },
  facebook: { label: 'Facebook intro', max: 101, make: (s) => style(s, s.bio) },
};
const grounds: Record<string, [string, string, string]> = {
  rose: ['#f7b2b7', '#8c1033', '#ffffff'],
  dusk: ['#f6a26b', '#6a2c70', '#ffffff'],
  sea: ['#9ad9db', '#1f4e79', '#ffffff'],
  paper: ['#fffaf0', '#f3e3d3', '#4d1524'],
  night: ['#2b2d55', '#0c0d1d', '#f7e7c8'],
};

async function storyImage(s: Settings) {
  const canvas = newCanvas(1080, 1920);
  const x = canvas.getContext('2d')!;
  const [from, to, ink] = grounds[s.ground];
  const ramp = x.createLinearGradient(0, 0, 700, 1920);
  ramp.addColorStop(0, from);
  ramp.addColorStop(1, to);
  x.fillStyle = ramp;
  x.fillRect(0, 0, 1080, 1920);
  await document.fonts.load(`150px "${s.font}"`, s.story);
  x.fillStyle = ink;
  x.textAlign = 'center';
  // Shrink until every line fits inside the area that the app's own buttons leave free.
  const wrapAt = (z: number) => {
    x.font = `${z}px "${s.font}", cursive`;
    const lines: string[] = [];
    for (const paragraph of s.story.split('\n')) {
      let line = '';
      for (const word of paragraph.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (line && x.measureText(next).width > 860) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      lines.push(line);
    }
    return lines;
  };
  let z = 190;
  let lines = wrapAt(z);
  while (z > 50 && (lines.length * z * 1.25 > 1200 || lines.some((line) => x.measureText(line).width > 900)))
    lines = wrapAt((z -= 8));
  lines.forEach((line, i) => x.fillText(line, 540, 960 + (i - (lines.length - 1) / 2) * z * 1.25 + z * 0.3));
  return canvas;
}

/** The one writing box edits the bio, the caption or the story, whichever is on show. */
const update = oneBox<Settings>({
  profile: { key: 'bio', label: 'Write your bio', max: 300 },
  caption: { key: 'caption', label: 'Write your caption', max: 2400 },
  story: { key: 'story', label: 'Write your story text', max: 140 },
  facebook: { key: 'bio', label: 'Write your bio', max: 300 },
});

start<Settings>({
  update,
  draw(s) {
    const { label, max, make } = outputs[s.view];
    const made = make(s);
    const used = size(made);
    for (const panel of findAll('[data-view]')) panel.hidden = panel.dataset.view !== s.view;
    byId('ig-name').textContent = convert(s.style, s.name) || 'Your name';
    byId('ig-handle').textContent = s.handle.toLowerCase().replace(/[^a-z0-9._]/g, '') || 'yourname';
    byId('ig-bio').textContent = outputs.profile.make(s) || 'Your bio';
    byId('fb-name').textContent = s.name || 'Your name';
    byId('fb-intro').textContent = outputs.facebook.make(s) || 'Your intro';
    const caption = outputs.caption.make(s);
    // Instagram folds a caption after about 125 characters.
    const letters = [...caption];
    byId('ig-caption').innerHTML =
      `<b>${escape(byId('ig-handle').textContent!)}</b> ${escape(letters.slice(0, 125).join(''))}${letters.length > 125 ? '<em>… more</em>' : ''}`;
    if (s.view === 'story')
      storyImage(s).then((picture) => {
        const canvas = byId<HTMLCanvasElement>('ig-story');
        const x = canvas.getContext('2d')!;
        x.imageSmoothingQuality = 'high';
        x.drawImage(picture, 0, 0, canvas.width, canvas.height);
      });
    byId('meter').innerHTML = max
      ? `<b class="${used > max ? 'bad' : ''}">${label}: ${used} of ${max}</b><i style="--fill:${Math.min(100, (used / max) * 100)}%"></i>${used > max ? `<span>${used - max} over the limit.</span>` : s.view === 'caption' ? '<span>The fold comes after about 125 characters, so put the cursive before it.</span>' : '<span>If the app refuses it, some versions count each cursive letter as two. Use fewer cursive words.</span>'}`
      : '<b>Story image: 1080 × 1920</b><span>The words stay clear of the top and bottom, where the app puts its own buttons.</span>';
    find('[data-act="copy"]').textContent = max ? `Copy ${label.toLowerCase()}` : 'Copy as text';
  },
  buttons: {
    rule() {
      if (!insert((text) => `${text}\n${find<HTMLSelectElement>('#ig-rule').value}\n`))
        toast('There is no room for a divider');
    },
    copy: (s) => copy(outputs[s.view].make(s), outputs[s.view].label),
    copyname: (s) => copy(convert(s.style, s.name), 'Name'),
    async story(s) {
      if (!s.story.trim()) return toast('Write the story text first');
      await download(await storyImage(s), s.story.slice(0, 24), 'story', 'Story image saved');
    },
  },
});

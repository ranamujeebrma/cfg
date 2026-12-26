/** Spot it: name the kind of lettering shown, with the reason after each answer. */
import { all, esc, one, say, type Look, type VisualModule } from './shared';

interface Config {
  ask: string;
  options: string[];
  rounds: { sample: Look; answer: number; why: string }[];
}

export default {
  html: ({ ask, options, rounds }) =>
    `<div class="scene">${say(rounds[0].sample)}</div><div class="spot"><strong>${esc(ask)}</strong><small>1 of ${rounds.length}</small></div><div class="options">${options
      .map((option) => `<button type="button" class="line">${esc(option)}</button>`)
      .join(
        '',
      )}</div><p class="told plain" aria-live="polite">Choose an answer to see the clue.</p><button type="button" class="line next" hidden>Next one</button>`,
  wire(root, { options, rounds }) {
    const buttons = all<HTMLButtonElement>(root, '.options button');
    const next = one<HTMLButtonElement>(root, '.next');
    let round = 0;
    let score = 0;
    let open = true;
    buttons.forEach(
      (button, i) =>
        (button.onclick = () => {
          if (!open) return;
          open = false;
          const { answer, why } = rounds[round];
          if (i === answer) score += 1;
          buttons[answer].classList.add('right');
          if (i !== answer) button.classList.add('wrong');
          const last = round === rounds.length - 1;
          one(root, '.told').innerHTML =
            `<strong>${i === answer ? 'Yes.' : `It is ${options[answer].toLowerCase()}.`}</strong> ${esc(why)}${last ? ` You got ${score} of ${rounds.length}.` : ''}`;
          next.textContent = last ? 'Play again' : 'Next one';
          next.hidden = false;
        }),
    );
    next.onclick = () => {
      round = (round + 1) % rounds.length;
      if (round === 0) score = 0;
      open = true;
      buttons.forEach((button) => button.classList.remove('right', 'wrong'));
      one(root, '.scene').innerHTML = say(rounds[round].sample);
      one(root, '.spot small').textContent = `${round + 1} of ${rounds.length}`;
      one(root, '.told').textContent = 'Choose an answer to see the clue.';
      next.hidden = true;
    };
  },
} satisfies VisualModule<Config>;

/** Quiz: a few either-or questions that end in a recommendation. */
import { all, choose, esc, one, say, type Look, type VisualModule } from './shared';

interface Config {
  questions: { ask: string; options: { label: string; points: number[] }[] }[];
  results: { title: string; text: string; sample: Look; link?: [string, string] }[];
}

const outcome = ({ title, text, sample, link }: Config['results'][number]) =>
  `<div class="scene">${say(sample)}</div><p class="told plain"><strong>${esc(title)}</strong> ${esc(text)}${link ? ` <a class="text-link" href="${link[1]}">${esc(link[0])}</a>` : ''}</p>`;

export default {
  html: ({ questions, results }) =>
    `<div class="ask">${questions
      .map(
        ({ ask, options }) =>
          `<div role="group" aria-label="${esc(ask)}"><strong>${esc(ask)}</strong><div class="options">${options.map(({ label }) => `<button type="button" aria-pressed="false">${esc(label)}</button>`).join('')}</div></div>`,
      )
      .join('')}</div><div class="outcome" aria-live="polite">${outcome(results[0])}</div>`,
  wire(root, { questions, results }) {
    const groups = all(root, '.ask [role=group]');
    const answers = questions.map(() => 0);
    const settle = () => {
      const totals = results.map((_, r) =>
        answers.reduce((sum, answer, q) => sum + questions[q].options[answer].points[r], 0),
      );
      one(root, '.outcome').innerHTML = outcome(results[totals.indexOf(Math.max(...totals))]);
    };
    groups.forEach((group, q) => {
      const buttons = all(group, 'button');
      choose(buttons, 0);
      buttons.forEach(
        (button, i) =>
          (button.onclick = () => {
            answers[q] = i;
            choose(buttons, i);
            settle();
          }),
      );
    });
    settle();
  },
} satisfies VisualModule<Config>;

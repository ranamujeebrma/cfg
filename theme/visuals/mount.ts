/** Wakes each visual shortly before it scrolls into view, loading only the kinds a page uses. */
import type { AnyVisual } from './index';

const modules = import.meta.glob<{ default: AnyVisual }>([
  './{analyse,body,builder,cards,compare,hotspots,layers,lines,measure,pick,quiz,slider,spot,steps,stroke,swap}.ts',
]);

export function mountVisuals() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(async ({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const figure = target as HTMLElement;
        const { default: visual } = await modules[`./${figure.dataset.viz}.ts`]();
        visual.wire(
          figure.querySelector<HTMLElement>('.body')!,
          JSON.parse(figure.querySelector('script')!.textContent!),
        );
        figure.dataset.ready = '';
      }),
    { rootMargin: '600px' },
  );
  document.querySelectorAll('[data-viz]').forEach((figure) => observer.observe(figure));
}

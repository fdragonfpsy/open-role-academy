import { uiIconMarkup, type UiIconName } from '../../lib/ui-icons';

/** Decorative Lucide icon (ISC). Always `aria-hidden`: the meaning is carried by the words next to it. */
export function Icon({ name, class: className = 'h-4 w-4' }: { name: UiIconName; class?: string }) {
  return (
    <svg
      class={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: uiIconMarkup(name) }}
    />
  );
}

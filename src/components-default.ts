import type { Props as UTreeProps, Emits as UTreeEmits, Slots as UTreeSlots } from './UTree.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTree?: UiloComponentDefault<UTreeProps, UTreeEmits, UTreeSlots>;
  }
}

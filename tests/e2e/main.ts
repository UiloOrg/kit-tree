import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import CheckableDemo from '../../examples/CheckableDemo.vue';
import ControlledDemo from '../../examples/ControlledDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

createApp(BasicDemo).mount('#app');

for (const [id, component] of [
  ['controlled', ControlledDemo],
  ['checkable', CheckableDemo],
  ['states', StatesDemo],
] as const) {
  const container = document.createElement('div');
  container.id = id;
  document.body.appendChild(container);
  createApp(component).mount(container);
}

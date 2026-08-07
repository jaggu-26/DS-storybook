import { beforeAll } from 'vitest';

// Registered inside beforeAll, not at module scope — the spy system patches
// customElements.define, so components must load after the test framework initializes.
beforeAll(async () => {
  await import('./dist/geoserve-design-system/geoserve-design-system.esm.js');
});

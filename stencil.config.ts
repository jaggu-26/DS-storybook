import { Config } from '@stencil/core';
import { sass } from '@stencil/sass';

export const config: Config = {
  namespace: 'geoserve-design-system',
  globalStyle: 'src/global/global.css',
  plugins: [sass()],
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      // Copies the whole tokens/ tree (not just index.css) so its relative
      // @import paths to primitive/semantic/component subfolders still
      // resolve for consumers loading tokens.css directly via a <link> tag,
      // not just bundler-based consumers that inline @import at build time.
      copy: [{ src: '../src/tokens', dest: 'tokens' }],
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    {
      type: 'docs-readme',
    },
    // reactOutputTarget() / angularOutputTarget() are added in Phase 6, once the
    // design-system-react / design-system-angular wrapper packages exist.
    // See CLAUDE.md and docs/architecture.md for the committed decision to add them.
  ],
};

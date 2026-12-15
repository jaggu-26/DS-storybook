import React from 'react';
import { addons } from 'storybook/manager-api';
import type { API_HashEntry } from 'storybook/manager-api';

/**
 * Storybook core shows a "Change status: New" review button (a plain "+"
 * glyph) next to every sidebar row that hasn't had its status manually set
 * yet — this is why recently-added components (e.g. Charts) show a "+"
 * that older, already-reviewed components don't. It's chrome for an
 * internal review workflow we don't use, not something tied to component
 * quality, so it's hidden sidebar-wide here rather than clicked away one
 * row at a time (which only "fixes" it for whoever clicks it, per browser).
 */
const style = document.createElement('style');
style.textContent = `
  [data-testid="tree-change-status-button"] { display: none !important; }
`;
document.head.appendChild(style);

const VERSION_TAG_PREFIX = 'version:';

function readVersion(item: API_HashEntry): string | null {
  const tag = item.tags?.find((t) => t.startsWith(VERSION_TAG_PREFIX));
  return tag ? tag.slice(VERSION_TAG_PREFIX.length) : null;
}

/**
 * Shows a small "v1"-style badge next to each component's name in the
 * sidebar, next to its status pill. Sourced from a `version:v1` tag on the
 * component's meta (tags are the one piece of story metadata guaranteed to
 * reach the manager UI — see each component's .stories.ts `tags` array).
 *
 * Only one version currently exists per component, so this just renders the
 * label. To later support browsing older versions, extend this into a
 * dropdown (e.g. reading multiple `version:*` tags, or an external version
 * history source) instead of a plain span.
 */
addons.setConfig({
  sidebar: {
    renderLabel: (item, _api) => {
      const version = item.type === 'component' ? readVersion(item) : null;
      if (!version) return item.name;
      return (
        <span
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
            width: '100%',
            minWidth: 0,
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</span>
          <span
            title={`Version ${version}`}
            style={{
              flexShrink: 0,
              fontSize: 10,
              fontWeight: 700,
              lineHeight: '14px',
              padding: '1px 6px',
              borderRadius: 4,
              color: '#3b4b66',
              background: '#e2e8f0',
            }}
          >
            {version}
          </span>
        </span>
      );
    },
  },
});

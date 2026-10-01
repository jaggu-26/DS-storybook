import React from 'react';
import { addons } from 'storybook/manager-api';
import type { API_HashEntry } from 'storybook/manager-api';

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

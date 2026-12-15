# gs-side-nav



<!-- Auto Generated Below -->


## Overview

Collapsible application shell navigation — a single element whose width
animates between a 56px icon rail and a 260px labeled panel, GPU-promoted
(`will-change: width; transform: translateZ(0)`) to keep the transition
smooth. Ported from the Pelagos "Side Navigation" spec.

The component renders the sidebar itself plus its backdrop; callers are
responsible for the 56px layout spacer and page content next to it (see
the story source), since those live outside the component's own box.

## Properties

| Property        | Attribute      | Description                                                                                                                                             | Type                      | Default     |
| --------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ----------- |
| `avatarLabel`   | `avatar-label` | Initials/letter shown in the footer avatar circle. Omit the avatar entirely by leaving this unset.                                                      | `string \| undefined`     | `undefined` |
| `avatarTitle`   | `avatar-title` |                                                                                                                                                         | `string`                  | `'Profile'` |
| `expanded`      | `expanded`     | Whether the sidebar is showing its 260px labeled state. Mutable — toggle it to drive expand/collapse programmatically. Reflected → `:host([expanded])`. | `boolean`                 | `false`     |
| `footerActions` | --             | Footer icon buttons (notifications, apps, …), stacked vertically when collapsed and in a row when expanded.                                             | `GSSideNavFooterAction[]` | `[]`        |
| `items`         | --             | Top-level nav items. Each may carry one level of `children` rendered as an accordion group.                                                             | `GSSideNavItem[]`         | `[]`        |
| `logoAlt`       | `logo-alt`     |                                                                                                                                                         | `string`                  | `'Logo'`    |
| `logoSrc`       | `logo-src`     | Logo image shown in the header once expanded.                                                                                                           | `string \| undefined`     | `undefined` |


## Events

| Event              | Description                                                                                        | Type                                      |
| ------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `gsAvatarClick`    | Fires when the footer avatar is clicked.                                                           | `CustomEvent<void>`                       |
| `gsExpandedChange` | Fires when expand/collapse is triggered by the hamburger, close button, backdrop click, or Escape. | `CustomEvent<{ expanded: boolean; }>`     |
| `gsFooterAction`   | Fires when a footer action button is clicked.                                                      | `CustomEvent<{ id: string; }>`            |
| `gsItemSelect`     | Fires when a leaf item (one with no children) is clicked.                                          | `CustomEvent<GSSideNavSelectEventDetail>` |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*

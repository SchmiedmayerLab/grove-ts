---
sidebar_position: 4
---

# Styling

How Grove components choose their look, and how your own components can follow it.
The [Color Tokens](./getting-started.md#color-tokens) are described in the getting started guide.

## Variants and Intents

`variant` sets the visual style and `intent` the meaning, and every style works with every intent.

```tsx
<Button>Save</Button>
<Button variant="outline" intent="danger">Remove</Button>
<Badge variant="subtle" intent="success">Synced</Badge>
```

`StatusDot` and `Progress` take the same `intent`, and menu items `neutral` or `danger`.

Your own components can work the same way.
Put a class such as `intent-danger` on an element, and use the colors of the role with classes such as `bg-intent-solid text-intent-on-solid`.

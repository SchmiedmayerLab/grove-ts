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
`Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup`, `Switch`, `Slider`, `Toggle` and `ToggleGroup` take `neutral` or `brand`.
To show main actions and selections in the color of your brand everywhere, see [Main Actions in the Brand Color](./getting-started.md#main-actions-in-the-brand-color).

Your own components can work the same way.
Put a class such as `intent-danger` on an element, and use the colors of the role with classes such as `bg-intent-solid text-intent-on-solid`.

## Interactive Elements

The `interactive` Tailwind variant matches links, enabled buttons and elements with `data-interactive="true"`.
`Badge` uses it to show hover colors only where a click does something.
Use it in your own components in the same way, for example `interactive:hover:bg-neutral-subtle`.

## Reduced Motion

Grove follows the `prefers-reduced-motion` setting of the operating system: overlays only fade, without sliding or zooming, and `Collapsible` and `Accordion` content opens and closes at once.

The `reduced-motion-fade` utility does the same for your own `tw-animate-css` animations:

```tsx
<div className="animate-in fade-in-0 slide-in-from-bottom-4 reduced-motion-fade">
  Saved
</div>
```

The `animate-entrance-*` utilities already include it.

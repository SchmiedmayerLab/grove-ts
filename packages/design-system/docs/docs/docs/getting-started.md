---
sidebar_position: 0
---

# Getting Started

Get up and running with Grove Design System in minutes.

### 1. Install the Package

```bash
npm install @schmiedmayerlab/grove-design-system
```

### 2. Install Tailwind

This package is built with Tailwind CSS. You'll need to configure Tailwind CSS to use Grove styles. Read more about setting up Tailwind CSS in the [Tailwind CSS Documentation](https://tailwindcss.com/docs/installation).

#### Simplified Tailwind installation guide

Install Tailwind CSS and PostCSS:

```bash
npm install tailwindcss @tailwindcss/postcss postcss --save-dev
```

Create `postcss.config.mjs` file:

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

Create `globals.css` file:

```css
@import "tailwindcss";
```

Ensure your `globals.css` is imported in your application. You can import it in the root file and add it to your `head` tag.

### 3. Configure Grove

In the file where you're importing tailwindcss (`globals.css` from the previous step), replace it with the Grove imports:

```css
/* This file automatically imports Tailwind CSS, Grove CSS variables and custom utilities. */
@import "@schmiedmayerlab/grove-design-system/tailwind.css";
/* This file applies global base styles, like background color, selection colors or cursor pointers. Separated from main file in case you want to opt-out from it.  */
@import "@schmiedmayerlab/grove-design-system/base.css";
/* ⚠️ Important! 
 * This file is required for Tailwind to generate CSS for Grove components.
 * Ensure that this path points to the correct `node_modules` location.
 * It's relative to your `globals.css` file.
 * If globals is in the root directory, it's `../node_modules/...`. 
 */
@source '../node_modules/@schmiedmayerlab/grove-design-system/dist/**/*.js';
```

Ensure that your `@source` points to the correct `node_modules` location.

### 4. Setup GroveProvider

`GroveProvider` provides global values to your Grove components.

It allows configuring:

- router objects
- theme
- messages displayed by Grove components

Wrap your entire application with the `GroveProvider`.

#### With Tanstack Router

```tsx
import {
  GroveProvider,
  GroveContextRouter,
} from "@schmiedmayerlab/grove-design-system";
import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

const routerProps: GroveContextRouter = {
  Link: ({ href, ...props }) => <Link to={href} {...props} />,
};

const Root = () => (
  <GroveProvider router={routerProps}>
    <Outlet />
  </GroveProvider>
);

export const Route = createRootRoute({
  component: Root,
});
```

#### With Next.js

```tsx
"use client";
import {
  GroveProvider,
  GroveContextRouter,
} from "@schmiedmayerlab/grove-design-system";
import Link from "next/link";

const routerProps: GroveContextRouter = {
  Link: ({ href, ...props }) => <Link href={href ?? "#"} {...props} />,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GroveProvider router={routerProps}>{children}</GroveProvider>
      </body>
    </html>
  );
}
```

### Color Schemes

Grove uses the light color scheme by default to preserve a predictable initial appearance.
Set `colorScheme="system"` to follow the browser or operating-system preference automatically and respond when it changes:

```tsx
<GroveProvider router={routerProps} colorScheme="system">
  {children}
</GroveProvider>
```

Use `colorScheme="light"` or `colorScheme="dark"` when an application provides a manual theme control.
Pass `themes` to change tokens of the default themes.
Tokens that are left out keep their default, so a theme only contains what differs:

```tsx
const themes = {
  light: {
    "color-brand-solid": "rgb(11 105 77)",
    "color-brand-text": "rgb(11 105 77)",
  },
  dark: {
    "color-brand-solid": "rgb(76 199 146)",
    "color-brand-on-solid": "rgb(7 20 14)",
    "color-brand-text": "rgb(76 199 146)",
  },
};

<GroveProvider router={routerProps} colorScheme="system" themes={themes}>
  {children}
</GroveProvider>;
```

Define `themes` outside of the component.
A value can also refer to a variable of your application, such as `var(--my-green)`.

Every token is also a CSS variable named after its key, such as `--color-brand-text`.
`tailwind.css` defines the light values on `:root`, and `GroveProvider` overrides them on the `<html>` element when `colorScheme` or `themes` is set, so `var(--color-brand-text)` works in custom CSS and arbitrary values.
The theme therefore also applies to the page body and to content rendered in portals, such as dialogs, menus, popovers and tooltips.
`GroveProvider` marks `<html>` with `data-grove-color-scheme="light"` or `data-grove-color-scheme="dark"`, which custom CSS can select.
Server-rendered pages include the theme in their markup, so they do not flash the light theme before hydration.

### Main Actions in the Brand Color

Main actions and selections are neutral by default.
Set `defaultIntent` to show them in the color of your brand, also inside Grove components such as `SignInForm`:

```tsx
<GroveProvider router={routerProps} defaultIntent="brand">
  {children}
</GroveProvider>
```

It applies to solid buttons, to controls that show a selection, such as `Checkbox` and `Slider`, and to the selected days of `Calendar`.
Other buttons stay neutral, and the `intent` of a component takes precedence.
Keep the default when your brand is red, because a red button means a destructive action.

### Embedding in Part of a Page

By default, the theme applies to the whole page, so set `colorScheme` and `themes` on a single provider.
Pass `root` to apply the theme to one element instead, for example for a widget embedded in another page.
Dialogs, menus, popovers, sheets and tooltips then render into the same element:

```tsx
const Widget = () => {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <div ref={setRoot} className="bg-page">
      <GroveProvider router={routerProps} colorScheme="dark" root={root}>
        <App />
      </GroveProvider>
    </div>
  );
};
```

Each provider with its own `root` can use a different theme.
Avoid `overflow: hidden` and `transform` on the element, because they clip or displace dialogs and menus.
Use `usePortalContainer()` to render your own portaled content into the same element, for example `<Portal container={usePortalContainer()}>`.

`root` can also be an element in an iframe or a shadow root, which needs its own copy of the stylesheets.
A shadow root additionally needs them in the main document, because browsers ignore `@property` rules in shadow roots.
Radix UI does not fully support focus and keyboard handling there, for example focus can leave an open dialog, so prefer an element in the main document or run the whole application inside the iframe.

### Translations

Grove components display English texts by default, such as the accessible name of a dialog's close button.
Pass `locale` and `messages` to `GroveProvider` to translate or reword them:

```tsx
import {
  GroveProvider,
  type PartialGroveMessages,
} from "@schmiedmayerlab/grove-design-system";

const messages: PartialGroveMessages = {
  dialog: { close: "Schließen" },
  dataTable: { searchEntity: "{entityName} suchen..." },
};

<GroveProvider router={routerProps} locale="de" messages={messages}>
  {children}
</GroveProvider>;
```

- Messages that are not provided are displayed in English.
- `enMessages` contains every message with its arguments, and typing a translation as `GroveMessages` reports missing messages.
- Messages use the [ICU message syntax](https://next-intl.dev/docs/usage/translations#icu-messages), so translations can use plural forms.
- Props such as `placeholder` or `title` take precedence over messages.
- Grove messages are independent of the application's own translations, so any localization library can be used next to them.

`Calendar` and `DatePicker` take month names, date formats, and navigation labels from their `locale` prop, which accepts the locales of `react-day-picker/locale`.

Functions that are not components, such as `copyToClipboard`, `notImplementedToast`, `parseUnknownError`, and `formatDateRange`, accept their texts as arguments.

### Color Tokens

Each token is a CSS variable and a set of Tailwind classes, for example `--color-line` and `border-line`.

| Token                            | Use                                                           |
| -------------------------------- | ------------------------------------------------------------- |
| `page`                           | Background of the page, dialogs and sheets                    |
| `sunken`                         | Areas that step back behind the content, such as a side panel |
| `raised`                         | Cards, tables and form controls                               |
| `overlay`                        | Popovers, menus and tooltips                                  |
| `overlay-highlight`              | Focused item of a menu or list in an overlay                  |
| `foreground`, `foreground-muted` | Text and secondary text on every background                   |
| `line`                           | Decorative separators and borders                             |
| `control`                        | Outlines of checkboxes and radios                             |
| `focus`                          | Focus rings of elements without a role, and selected text     |

Colors with a meaning are grouped in roles:

- `neutral` for the main action, selected controls, hovered items and everything without a special meaning.
- `brand` for the identity of the application, such as the active navigation item and progress.
- `danger`, `success`, `warning` and `info` for destructive actions, statuses and links.

Each role has the same slots, so every combination works the same way in both themes:

| Slot                          | Use                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `solid`                       | Fill of a button or badge                                                                                           |
| `on-solid`                    | Text and icons on `solid`                                                                                           |
| `text`                        | Colored text on a background or on `subtle`, and the focus ring                                                     |
| `subtle`                      | Quiet fill                                                                                                          |
| `border`                      | Outline of an element of the role, and for `neutral` of text fields, the unchecked switch and the track of a slider |
| `solid-hover`, `subtle-hover` | The fills while hovered                                                                                             |

```tsx
<button className="bg-danger-solid text-danger-on-solid hover:bg-danger-solid-hover">
  Delete
</button>
<p className="bg-warning-subtle text-warning-text">Two visits are overdue</p>
```

To change a role, set `solid`, `on-solid` and `text`.
`subtle`, `border` and the hover colors are mixed from `solid` and `raised`, so they follow.

The default brand color is Stanford Cardinal.
Buttons are neutral, so a red button always means a destructive action.

Focus rings are neutral too, because a red ring around a field looks like an error.
An application whose brand is not red can set `focus` to its brand color.

A test keeps text at a contrast of 4.5:1 or more, and small controls and focus rings at 3:1 or more.
It lists the few colors that stay below on purpose, with the reason.

## Basic Usage

## Importing

### By root

You can import everything from the root of the package:

```tsx
import { Button, Input, Card } from "@schmiedmayerlab/grove-design-system";
```

This approach guarantees simplicity.

### By module

You can also import specific modules:

```tsx
import { Button } from "@schmiedmayerlab/grove-design-system/components/Button";
import { Card } from "@schmiedmayerlab/grove-design-system/components/Card";
import { Input } from "@schmiedmayerlab/grove-design-system/components/Input";
```

This approach might reduce bundle size, but it's more verbose. In Next.JS it might be necessary to import components individually if you want to use them on the server-side. Root includes all components, as well as those clients-only.

### Using Components

Import and use components to compose your UI:

```tsx
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
  Notification,
  Badge,
  Tooltip,
  Button,
} from "@schmiedmayerlab/grove-design-system";

const App = () => (
  <main className="flex h-screen w-screen items-center justify-center">
    <Card className="min-w-lg">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <Tooltip tooltip="You have 1 unread notification">
          <Badge variant="subtle" intent="danger" size="sm">
            1
          </Badge>
        </Tooltip>
      </CardHeader>
      <Notification
        title="Appointment scheduled"
        message="Your appointment scheduled at 10:00 AM"
        time={new Date()}
        isRead={false}
        actions={
          <Button size="xs" variant="outline">
            Reschedule
          </Button>
        }
      />
      <Notification
        title="New message"
        message="You have a new message from Dr. Smith"
        time={new Date(Date.now() - 1000 * 60 * 60 * 24 * 12)}
        isRead={true}
      />
      <CardFooter className="pt-5">
        <Button>Mark all as read</Button>
        <Button variant="subtle">See more</Button>
      </CardFooter>
    </Card>
  </main>
);
```

### Form Handling

Use the built-in form utilities with React Hook Form and Zod:

```tsx
import {
  Button,
  useForm,
  Field,
  Input,
  FormError,
  sleep,
} from "@schmiedmayerlab/grove-design-system";
import { z } from "zod";

const formSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// Emulated login call to backend
const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  await sleep(1000);
  if (Math.random() > 0.5) {
    // automatically surfaced through `form.formError`
    throw new Error("Invalid credentials");
  } else {
    // login successful
  }
};

const LoginForm = () => {
  const form = useForm({
    formSchema,
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = form.handleSubmit(async (form) => {
    await login(form);
    // proceed with a success path
    alert("Login worked, redirect...");
  });

  return (
    <form onSubmit={onSubmit}>
      <pre className="mb-4 text-xs">
        {JSON.stringify(form.watch(), null, 2)}
      </pre>
      <FormError formError={form.formError} />
      {/* Form errors, labels, name, aria attribute are automatically appended using Field component */}
      <Field
        control={form.control}
        name="email"
        label="Email"
        render={({ field }) => <Input {...field} />}
      />
      <Field
        control={form.control}
        name="password"
        label="Password"
        render={({ field }) => <Input {...field} type="password" />}
      />
      <Button type="submit" isPending={form.formState.isSubmitting}>
        Login
      </Button>
    </form>
  );
};

const App = () => (
  <main className="flex h-screen items-center justify-center">
    <div className="w-lg">
      <LoginForm />
    </div>
  </main>
);
```

An invalid field has a red border and a red focus ring, because `Field` sets `aria-invalid` on its control.
Add the class `invalid-state` next to `focus-ring` to give your own controls the same look.

A plain class such as `border-info-solid` does not replace the red border, so that an error stays visible.
Use the `aria-invalid` variant to change it, or `in-aria-invalid` for the options of a `RadioGroup` or `CheckboxGroup`:

```tsx
<Input className="aria-invalid:border-info-solid aria-invalid:focus-visible:ring-info-solid" />
```

### Using Molecules

Molecules are higher-level components that provide complex, yet common UI patterns:

```tsx
import { DashboardLayout } from "@schmiedmayerlab/grove-design-system/molecules/DashboardLayout";
import { Notifications } from "@schmiedmayerlab/grove-design-system/molecules/Notifications";

function Dashboard() {
  return (
    <DashboardLayout
      navigation={[
        { label: "Home", href: "/" },
        { label: "Settings", href: "/settings" },
      ]}
    >
      <Notifications />
      <h1>Dashboard Content</h1>
    </DashboardLayout>
  );
}
```

### Signing In

`SignInForm` does not depend on an authentication provider.
Pass it functions that sign the user in, and it handles validation, pending state and errors:

```tsx
import { SignInForm } from "@schmiedmayerlab/grove-design-system/molecules/SignInForm";

const SignIn = () => (
  <SignInForm
    providers={[{ name: "Stanford", signIn: () => signInWithStanford() }]}
    onEmailPasswordSubmit={({ email, password }) => signIn(email, password)}
    onError={(error) => console.error("Sign-in failed", error)}
  />
);
```

Use `mapError` to tell the form which errors mean wrong credentials and which mean that the user cancelled.
The texts are the `signInForm` messages of [`GroveProvider`](#translations).

#### With Firebase

The `firebase` entry point connects the form to Firebase Authentication.
Firebase is an optional peer dependency, so install it first:

```bash
npm install firebase
```

`createFirebaseSignIn` creates the props of the form, including `mapError`, and `useAuthUser` returns the signed-in user:

```tsx
import {
  createFirebaseSignIn,
  useAuthUser,
} from "@schmiedmayerlab/grove-design-system/firebase";
import { SignInForm } from "@schmiedmayerlab/grove-design-system/molecules/SignInForm";
import { GoogleAuthProvider } from "firebase/auth";
import { auth } from "./firebase";

const firebaseSignIn = createFirebaseSignIn({
  auth,
  providers: [{ name: "Google", provider: new GoogleAuthProvider() }],
});

const SignIn = () => {
  const user = useAuthUser(auth);
  if (user) return <p>Signed in as {user.email}</p>;
  return <SignInForm {...firebaseSignIn} />;
};
```

The root entry point does not export the Firebase functions, so applications without Firebase never load it.

### Utilities

Use helper utilities throughout your app:

```tsx
import {
  cn,
  formatDate,
  useOpenState,
} from "@schmiedmayerlab/grove-design-system";

const MyComponent = () => {
  const dialog = useOpenState();

  return (
    <div className={cn("p-4", dialog.isOpen && "bg-danger-subtle")}>
      <p>Date: {formatDate(new Date())}</p>
      <button onClick={dialog.open}>Open Dialog</button>
      {dialog.isOpen && <div>Dialog</div>}
    </div>
  );
};
```

## Next Steps

- **[Browse Components in Storybook](https://schmiedmayerlab.github.io/grove-ts/storybook/)** - Interactive examples and documentation
- **[API Reference](../api/GroveProvider)** - Detailed component and utility documentation
- **[Why Grove?](./why-grove.md)** - Learn about the library's philosophy and approach
- **[Technology Stack](./technology-stack.md)** - Understand the underlying technologies

## Need Help?

- Report issues on [GitHub](https://github.com/SchmiedmayerLab/grove-ts/issues)

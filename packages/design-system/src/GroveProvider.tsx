//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT

import {
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useInsertionEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { DefaultTooltipProvider } from "@/components/Tooltip/TooltipProvider";
import {
  createGroveTranslator,
  GroveTranslatorContext,
  type PartialGroveMessages,
} from "@/messages/messages";
import { darkTheme } from "@/theme/dark";
import type { SelectionIntent } from "@/theme/intents";
import { lightTheme } from "@/theme/light";
import { DefaultIntentContext } from "@/theme/selectionIntent";
import {
  type ColorScheme,
  type GroveThemes,
  type ResolvedColorScheme,
  type Theme,
  themeToCSSProperties,
} from "@/theme/utils";
import { usePrefersDarkMode } from "@/utils/useMedia";

/**
 * Allows injecting the necessary router-related components.
 *
 * @remarks
 * Grove Web is router-agnostic.
 * We need to provide a way to inject router-specific dependencies.
 * Projects can have different routers:
 * Tanstack Router, React Router, Next router.
 * See {@link GroveProvider} for examples with Next and Tanstack Router.
 */
export interface GroveContextRouter {
  /**
   * Link component. Make sure to provide your router's Link component.
   */
  Link: (props: ComponentProps<"a">) => ReactNode;
}

export interface GroveContextType {
  router: GroveContextRouter;
}

export const GroveContext = createContext<GroveContextType | null>(null);

/**
 * Returns GroveContextType from context and validates its presence.
 * @throws {Error} When used outside GroveProvider.
 */
export const useGroveContext = () => {
  const value = use(GroveContext);
  if (!value) {
    throw new Error(
      "useGroveContext must be used within GroveProvider. Make sure to wrap your application with GroveProvider",
    );
  }
  return value;
};

const PortalContainerContext = createContext<HTMLElement | null | undefined>(
  undefined,
);

/**
 * Returns the element that portaled content, such as dialogs and menus, renders into.
 * It is the given container, or the `root` of the nearest `GroveProvider`.
 * Without either it is `undefined`, and portals use `document.body`.
 *
 * @example
 * ```tsx
 * const container = usePortalContainer();
 * return <Portal container={container}>...</Portal>;
 * ```
 */
export const usePortalContainer = <T extends Element | DocumentFragment>(
  container?: T | null,
) => {
  const root = use(PortalContainerContext);
  return container ?? root ?? undefined;
};

export interface GroveProviderProps extends GroveContextType {
  children?: ReactNode;
  /**
   * Selects the active color scheme. `system` follows browser and operating-system settings.
   * Existing applications remain light unless this property is provided.
   *
   * @default "light"
   */
  colorScheme?: ColorScheme;
  /**
   * Changes tokens of the default themes. Tokens that are left out keep their default.
   * Define the object outside of the component or memoize it, because every change applies the theme again.
   */
  themes?: Partial<GroveThemes>;
  /**
   * Color of main actions and selections: solid buttons, checked controls and the selected day of a calendar.
   * The `intent` of a component takes precedence.
   * Use `brand` when the brand is not red, because a red button means a destructive action.
   *
   * @default The `defaultIntent` of the parent provider, or "neutral"
   */
  defaultIntent?: SelectionIntent;
  /**
   * Element that receives the theme and that portaled content, such as dialogs and menus, renders into.
   * Set it to embed Grove in a part of a page.
   * By default the theme applies to the `<html>` element and portals render into `document.body`.
   * Pass `null` while the element is not mounted yet, for example with `const [root, setRoot] = useState<HTMLElement | null>(null)`.
   */
  root?: HTMLElement | null;
  /**
   * Locale of the provided {@link GroveProviderProps#messages|messages}, used to format their arguments and select plural forms.
   *
   * @default "en"
   */
  locale?: string;
  /**
   * Overrides or translates the texts built into Grove components.
   * Messages that are not provided are displayed in English.
   * Define the object outside of the component or memoize it, because every change rerenders Grove components.
   */
  messages?: PartialGroveMessages;
}

const resolveColorScheme = (
  preference: ColorScheme,
  prefersDarkMode: boolean,
): ResolvedColorScheme => {
  if (preference !== "system") return preference;
  return prefersDarkMode ? "dark" : "light";
};

const getTheme = (
  colorScheme: ResolvedColorScheme,
  themes: Partial<GroveThemes> | undefined,
): Theme =>
  Object.assign(
    {},
    colorScheme === "dark" ? darkTheme : lightTheme,
    themes?.[colorScheme],
  );

const getThemeDeclarations = (theme: Theme, colorScheme: ResolvedColorScheme) =>
  Object.entries({
    ...themeToCSSProperties(theme),
    color: "var(--color-foreground)",
    "color-scheme": colorScheme,
  }).map(([name, value]) => [name, String(value)] as const);

/**
 * Returns the theme as a stylesheet for server-rendered markup.
 * The server does not know the system color scheme, so a media query selects it.
 */
const getThemeStylesheet = (
  preference: ColorScheme,
  themes: Partial<GroveThemes> | undefined,
) => {
  const getRule = (colorScheme: ResolvedColorScheme) =>
    `:root{${getThemeDeclarations(getTheme(colorScheme, themes), colorScheme)
      .map(([name, value]) => `${name}:${value}`)
      .join(";")}}`;
  if (preference !== "system") return getRule(preference);
  return `${getRule("light")}@media (prefers-color-scheme:dark){${getRule("dark")}}`;
};

const subscribeToNothing = () => () => undefined;

/**
 * Whether the current render produces or hydrates server-rendered markup.
 */
const useIsServerMarkup = () =>
  useSyncExternalStore(
    subscribeToNothing,
    () => false,
    () => true,
  );

/**
 * Injects necessary context providers for Grove components.
 * Wrap your entire application with this component
 * Injected elements:
 * - router configuration (Link component used by your application)
 * - CSS variables for theme, set on `<html>` or `root` when `colorScheme` or `themes` is provided
 * - container for portaled content, when `root` is provided
 * - messages displayed by Grove components
 * - default color of main actions and selections
 * - open delay shared by all tooltips
 *
 * @example
 * // Follow the browser or operating-system color scheme
 * ```tsx
 * <GroveProvider router={routerProps} colorScheme="system">
 *   <App />
 * </GroveProvider>
 * ```
 *
 * @example
 * // Translate Grove components
 * ```tsx
 * <GroveProvider
 *   router={routerProps}
 *   locale="de"
 *   messages={{ dialog: { close: "Schließen" } }}
 * >
 *   <App />
 * </GroveProvider>
 * ```
 *
 * @example
 * // Usage with Next.js
 * ```ts
 * import { GroveProvider, GroveContextRouter } from "@schmiedmayerlab/grove-design-system";
 * import Link from "next/link";
 *
 * const routerProps: GroveContextRouter = {
 *   Link: ({ href, ...props }) => <Link href={href ?? "#"} {...props} />,
 * };
 * <GroveProvider router={routerProps}>...</GroveProvider>;
 * ```
 *
 * @example
 * // Usage with @tanstack/react-router
 * ```ts
 * import { GroveProvider, GroveContextRouter } from "@schmiedmayerlab/grove-design-system";
 * import { Link } from "@tanstack/react-router";
 *
 * const routerProps: GroveContextRouter = {
 *   Link: ({ href, ...props }) => <Link to={href} {...props} />,
 * };
 * <GroveProvider router={routerProps}>...</GroveProvider>;
 * ```
 */
export const GroveProvider = ({
  children,
  colorScheme,
  defaultIntent,
  locale,
  messages,
  root,
  router,
  themes,
}: GroveProviderProps) => {
  const isServerMarkup = useIsServerMarkup();
  const prefersDarkMode = usePrefersDarkMode();
  const colorSchemePreference = colorScheme ?? "light";
  const resolvedColorScheme = resolveColorScheme(
    colorSchemePreference,
    prefersDarkMode,
  );
  const selectedTheme = useMemo(
    () => getTheme(resolvedColorScheme, themes),
    [resolvedColorScheme, themes],
  );
  const isThemed = colorScheme !== undefined || themes !== undefined;

  const parentDefaultIntent = use(DefaultIntentContext);
  const parentPortalContainer = use(PortalContainerContext);
  const groveContextValue = useMemo(() => ({ router }), [router]);
  const translator = useMemo(
    () => createGroveTranslator(locale, messages),
    [locale, messages],
  );

  // An insertion effect runs before layout effects, so components never measure or animate from the default tokens.
  useInsertionEffect(() => {
    // Until hydration completes, the stylesheet in the server-rendered markup applies the theme.
    if (!isThemed || isServerMarkup || root === null) return undefined;
    const { dataset, style } = root ?? document.documentElement;
    const declarations = getThemeDeclarations(
      selectedTheme,
      resolvedColorScheme,
    );
    for (const [name, value] of declarations) style.setProperty(name, value);
    dataset.groveColorScheme = resolvedColorScheme;
    dataset.groveColorSchemePreference = colorSchemePreference;
    return () => {
      for (const [name] of declarations) style.removeProperty(name);
      delete dataset.groveColorScheme;
      delete dataset.groveColorSchemePreference;
    };
  }, [
    colorSchemePreference,
    isServerMarkup,
    isThemed,
    resolvedColorScheme,
    root,
    selectedTheme,
  ]);

  return (
    <GroveContext value={groveContextValue}>
      <GroveTranslatorContext value={translator}>
        <PortalContainerContext
          value={root === undefined ? parentPortalContainer : root}
        >
          {isThemed && isServerMarkup && root === undefined && (
            <style>{getThemeStylesheet(colorSchemePreference, themes)}</style>
          )}
          <DefaultIntentContext value={defaultIntent ?? parentDefaultIntent}>
            <DefaultTooltipProvider>{children}</DefaultTooltipProvider>
          </DefaultIntentContext>
        </PortalContainerContext>
      </GroveTranslatorContext>
    </GroveContext>
  );
};

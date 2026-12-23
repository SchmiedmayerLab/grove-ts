//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT

import {
  type CSSProperties,
  type ComponentProps,
  createContext,
  type ReactNode,
  use,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  createGroveTranslator,
  GroveTranslatorContext,
  type PartialGroveMessages,
} from "@/messages/messages";
import { darkTheme } from "@/theme/dark";
import { lightTheme } from "@/theme/light";
import {
  type ColorScheme,
  type GroveThemes,
  type ResolvedColorScheme,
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

const PortalContainerContext = createContext<HTMLElement | undefined>(
  undefined,
);

/**
 * Returns the element that portaled content, such as dialogs and menus, renders into.
 * Inside a `GroveProvider` with a `colorScheme` or `themes`, it is an element on `document.body` that carries that provider's theme.
 * Otherwise it is `undefined`, and portals use `document.body`.
 */
export const usePortalContainer = () => use(PortalContainerContext);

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
   * Overrides either of Grove's default theme token sets.
   */
  themes?: Partial<GroveThemes>;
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

/**
 * Injects necessary context providers for Grove components.
 * Wrap your entire application with this component
 * Injected elements:
 * - router configuration (Link component used by your application)
 * - CSS variables for theme
 * - a themed container on `document.body` for portaled content, such as dialogs and menus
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
  locale,
  messages,
  router,
  themes,
}: GroveProviderProps) => {
  const prefersDarkMode = usePrefersDarkMode();
  const colorSchemePreference = colorScheme ?? "light";
  const resolvedColorScheme = resolveColorScheme(
    colorSchemePreference,
    prefersDarkMode,
  );
  const selectedTheme =
    themes?.[resolvedColorScheme] ??
    (resolvedColorScheme === "dark" ? darkTheme : lightTheme);

  const isThemed = colorScheme !== undefined || themes !== undefined;
  const parentPortalContainer = usePortalContainer();
  // The container exists only on the client, so server and hydration renders match;
  // a layout effect creates it before the first paint of portaled content.
  const [portalContainer, setPortalContainer] = useState<HTMLElement>();
  useLayoutEffect(() => {
    if (!isThemed) return;
    const element = document.createElement("div");
    element.dataset.grovePortalContainer = "";
    document.body.append(element);
    // oxlint-disable-next-line @eslint-react/set-state-in-effect -- The container is DOM outside React and must exist before portals use it.
    setPortalContainer(element);
    return () => {
      element.remove();
      setPortalContainer(undefined);
    };
  }, [isThemed]);

  const groveContextValue = useMemo(() => ({ router }), [router]);
  const translator = useMemo(
    () => createGroveTranslator(locale, messages),
    [locale, messages],
  );
  const themeStyle = useMemo<CSSProperties>(
    () => ({
      ...themeToCSSProperties(selectedTheme),
      color: "var(--color-foreground)",
      colorScheme: resolvedColorScheme,
      display: "contents",
    }),
    [resolvedColorScheme, selectedTheme],
  );

  useLayoutEffect(() => {
    if (!portalContainer) return;
    portalContainer.dataset.groveColorScheme = resolvedColorScheme;
    portalContainer.dataset.groveColorSchemePreference = colorSchemePreference;
    const { style } = portalContainer;
    // Start from no styles, so tokens of an earlier theme do not remain.
    style.cssText = "";
    for (const [name, value] of Object.entries(themeStyle)) {
      if (name.startsWith("--")) style.setProperty(name, String(value));
    }
    style.color = "var(--color-foreground)";
    style.colorScheme = resolvedColorScheme;
    style.display = "contents";
  }, [colorSchemePreference, portalContainer, resolvedColorScheme, themeStyle]);

  const themedChildren = isThemed ? (
    <div
      data-grove-color-scheme={resolvedColorScheme}
      data-grove-color-scheme-preference={colorSchemePreference}
      style={themeStyle}
    >
      {children}
    </div>
  ) : (
    children
  );

  return (
    <GroveContext value={groveContextValue}>
      <PortalContainerContext
        value={isThemed ? portalContainer : parentPortalContainer}
      >
        {themedChildren}
      </PortalContainerContext>
    </GroveContext>
  );
};

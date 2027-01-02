//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Search } from "lucide-react";
import type { ComponentProps } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import type { InputProps } from "../Input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../InputGroup";

/**
 * The {@link InputGroup} around the global search input.
 */
export const GlobalFilterInputContainer = ({
  className,
  ...props
}: ComponentProps<"div">) => (
  <InputGroup
    data-slot="global-filter-input"
    className={cn("w-auto max-w-72 grow", className)}
    {...props}
  />
);

/**
 * The search icon at the start of the global search input.
 */
export const GlobalFilterInputIcon = ({
  className,
  ...props
}: ComponentProps<typeof Search>) => (
  <InputGroupAddon>
    <Search className={cn("size-5", className)} aria-hidden="true" {...props} />
  </InputGroupAddon>
);

interface GlobalFilterInputInputProps extends InputProps {
  entityName?: string;
}

/**
 * The input of the global search, labelled with the entity name.
 */
export const GlobalFilterInputInput = ({
  entityName,
  ...props
}: GlobalFilterInputInputProps) => {
  const t = useGroveTranslations();
  const placeholder = entityName
    ? t("dataTable.searchEntity", { entityName })
    : t("dataTable.search");
  return (
    <InputGroupInput
      placeholder={placeholder}
      aria-label={placeholder}
      defaultValue=""
      {...props}
    />
  );
};

interface GlobalFilterInputProps extends GlobalFilterInputInputProps {}

/**
 * Renders input for global text search.
 */
export const GlobalFilterInput = (props: GlobalFilterInputProps) => (
  <GlobalFilterInputContainer>
    <GlobalFilterInputIcon />
    <GlobalFilterInputInput {...props} />
  </GlobalFilterInputContainer>
);

//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { format, isDate } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { Calendar as CalendarIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import { Button } from "../Button";
import { Calendar } from "../Calendar";
import { PopoverRoot, PopoverTrigger, PopoverContent } from "../Popover";

export type DatePickerProps = ComponentProps<typeof Calendar>;

/**
 * {@link Calendar} component displayed within a popover triggered by input-like button.
 */
export const DatePicker = (props: DatePickerProps) => {
  const t = useGroveTranslations();
  const { showTimePicker } = props;
  const selected = props.mode !== undefined ? props.selected : null;
  const timeFormat = showTimePicker ? " - p" : "";
  const displayValue =
    selected && isDate(selected)
      ? format(selected, `PPP${timeFormat}`, {
          locale: { ...enUS, ...props.locale },
        })
      : t("datePicker.placeholder");
  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button
          data-slot="date-picker"
          variant="outline"
          className={cn(
            "border-neutral-border bg-raised w-full justify-start text-left text-sm",
            !selected && "text-foreground-muted",
          )}
        >
          <CalendarIcon className="size-4" />
          {displayValue}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar {...props} />
      </PopoverContent>
    </PopoverRoot>
  );
};

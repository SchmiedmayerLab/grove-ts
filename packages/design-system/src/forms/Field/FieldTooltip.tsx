//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { InfoButton } from "@/components/InfoButton";
import { Tooltip, type TooltipProps } from "@/components/Tooltip";
import type { FieldProps } from "@/forms";
import { useGroveTranslations } from "@/messages/messages";
import { ensureString } from "@/utils/misc";

interface FieldTooltipProps extends TooltipProps, Pick<FieldProps, "label"> {
  id: string;
}

/**
 * Info tooltip to be used within Field context.
 */
export const FieldTooltip = ({ label, id, ...props }: FieldTooltipProps) => {
  const t = useGroveTranslations();
  return (
    <Tooltip {...props}>
      <InfoButton
        aria-label={t("field.moreInformation", {
          label: ensureString(label) ?? id,
        })}
      />
    </Tooltip>
  );
};

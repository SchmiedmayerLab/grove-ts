//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { LogOut, Settings, UserMinus } from "lucide-react";
import { useIsDocs } from "@/tests/storybook";
import { Button } from "../Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const meta: Meta<typeof DropdownMenu> = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
};

export default meta;

/**
 * Storybook in Docs view needs couple adjustments to provide good overview behavior.
 */
const useProps = () => {
  const isDocs = useIsDocs();
  return {
    menu: {
      modal: !isDocs,
    },
    content: {
      container: isDocs ? null : undefined,
      avoidCollisions: isDocs ? false : undefined,
    },
  };
};

/**
 * Dropdown with modality and appended to the body.
 */
export const Triggerable = () => (
  <DropdownMenu>
    <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem>
        <LogOut />
        Action one
      </DropdownMenuItem>
      <DropdownMenuItem>
        <LogOut />
        Action two
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

export const Simple = () => {
  const props = useProps();
  return (
    <div style={{ minHeight: 100 }}>
      <DropdownMenu open={true} {...props.menu}>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent {...props.content}>
          <DropdownMenuItem>
            <LogOut />
            Action one
          </DropdownMenuItem>
          <DropdownMenuItem>
            <LogOut />
            Action two
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

/**
 * Use `intent="danger"` for actions that delete or irreversibly change data.
 * Keep an icon or a clear label, so the color is never the only cue.
 * For the common delete action, see `DropdownMenuDeleteItem`.
 */
export const Danger = () => {
  const props = useProps();
  return (
    <div style={{ minHeight: 140 }}>
      <DropdownMenu open={true} {...props.menu}>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent className="w-48" {...props.content}>
          <DropdownMenuItem>
            <Settings />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem intent="danger">
            <UserMinus />
            Remove member
          </DropdownMenuItem>
          <DropdownMenuItem intent="danger" disabled>
            <LogOut />
            Leave study
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export const Complex = () => {
  const props = useProps();
  return (
    <div style={{ minHeight: 300 }}>
      <DropdownMenu open={true} {...props.menu}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">Trigger</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" {...props.content}>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <LogOut />
              <span>Profile</span>
              <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <LogOut />
              <span>Billing</span>
              <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LogOut />
              <span>Settings</span>
              <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LogOut />
              <span>Keyboard shortcuts</span>
              <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <LogOut />
                <span>Invite users</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuPortal>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>
                    <LogOut />
                    <span>Email</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <LogOut />
                    <span>Message</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut />
                    <span>More...</span>
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuPortal>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut />
            <span>Log out</span>
            <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

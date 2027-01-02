//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { type GroveContextRouter, GroveProvider } from "@/GroveProvider";
import { renderWithProviders } from "@/tests/helpers";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from ".";

const router: GroveContextRouter = {
  Link: (props) => <a {...props} />,
};

interface ArchiveDialogProps {
  onArchive?: ComponentProps<typeof AlertDialogAction>["onClick"];
}

const ArchiveDialog = ({ onArchive }: ArchiveDialogProps) => (
  <AlertDialog>
    <AlertDialogTrigger>Archive study</AlertDialogTrigger>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Archive this study?</AlertDialogTitle>
        <AlertDialogDescription>
          Participants can no longer submit data.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel />
        <AlertDialogAction onClick={onArchive}>Archive</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

const getTrigger = () => screen.getByRole("button", { name: "Archive study" });
const getCancel = () => screen.getByRole("button", { name: "Cancel" });
const getAction = () => screen.getByRole("button", { name: "Archive" });
const queryDialog = () => screen.queryByRole("alertdialog");
const getOverlay = () => {
  const overlay = document.querySelector<HTMLElement>(
    "[data-slot=alert-dialog-overlay]",
  );
  if (!overlay) throw new Error("The alert dialog overlay is not rendered");
  return overlay;
};

const openWithKeyboard = async () => {
  const user = userEvent.setup();
  await user.tab();
  expect(getTrigger()).toHaveFocus();
  await user.keyboard("{Enter}");
  return user;
};

describe("AlertDialog", () => {
  it("renders an alert dialog named by its title and described by its description", async () => {
    renderWithProviders(<ArchiveDialog />);
    expect(queryDialog()).not.toBeInTheDocument();

    await openWithKeyboard();

    const dialog = screen.getByRole("alertdialog", {
      name: "Archive this study?",
    });
    expect(dialog).toHaveAccessibleDescription(
      "Participants can no longer submit data.",
    );
    // An alert dialog is answered, not dismissed, so it has no close button.
    expect(
      screen.queryByRole("button", { name: "Close" }),
    ).not.toBeInTheDocument();
  });

  it("opens with focus on the cancel button, so Enter does not confirm", async () => {
    const onArchive = vi.fn();
    renderWithProviders(<ArchiveDialog onArchive={onArchive} />);

    const user = await openWithKeyboard();
    expect(getCancel()).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(queryDialog()).not.toBeInTheDocument();
    expect(onArchive).not.toHaveBeenCalled();
    expect(getTrigger()).toHaveFocus();
  });

  it("keeps focus inside while it is open", async () => {
    renderWithProviders(<ArchiveDialog />);

    const user = await openWithKeyboard();
    expect(getCancel()).toHaveFocus();

    await user.tab();
    expect(getAction()).toHaveFocus();

    await user.tab();
    expect(getCancel()).toHaveFocus();

    await user.tab({ shift: true });
    expect(getAction()).toHaveFocus();
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const onArchive = vi.fn();
    renderWithProviders(<ArchiveDialog onArchive={onArchive} />);

    const user = await openWithKeyboard();
    await user.keyboard("{Escape}");

    expect(queryDialog()).not.toBeInTheDocument();
    expect(onArchive).not.toHaveBeenCalled();
    expect(getTrigger()).toHaveFocus();
  });

  it("stays open when the overlay is clicked", async () => {
    renderWithProviders(<ArchiveDialog />);

    const user = await openWithKeyboard();
    await user.click(getOverlay());

    expect(queryDialog()).toBeInTheDocument();
  });

  it("confirms with the action button and closes", async () => {
    const onArchive = vi.fn();
    renderWithProviders(<ArchiveDialog onArchive={onArchive} />);

    const user = await openWithKeyboard();
    await user.tab();
    await user.keyboard("{Enter}");

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(queryDialog()).not.toBeInTheDocument();
    expect(getTrigger()).toHaveFocus();
  });

  it("stays open when the action prevents the default", async () => {
    const onArchive = vi.fn<
      NonNullable<ComponentProps<typeof AlertDialogAction>["onClick"]>
    >((event) => event.preventDefault());
    renderWithProviders(<ArchiveDialog onArchive={onArchive} />);

    const user = await openWithKeyboard();
    await user.click(getAction());

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(queryDialog()).toBeInTheDocument();
  });

  it("reads the cancel label from the GroveProvider messages", async () => {
    render(
      <GroveProvider
        router={router}
        messages={{ alertDialog: { cancel: "Abbrechen" } }}
      >
        <ArchiveDialog />
      </GroveProvider>,
    );

    await openWithKeyboard();

    expect(screen.getByRole("button", { name: "Abbrechen" })).toHaveFocus();
  });

  it("renders into the root of the GroveProvider", () => {
    const root = document.createElement("div");
    document.body.append(root);
    render(
      <GroveProvider router={router} colorScheme="dark" root={root}>
        <AlertDialog defaultOpen>
          <AlertDialogContent>
            <AlertDialogTitle>Leave this page?</AlertDialogTitle>
            <AlertDialogDescription>
              Unsaved changes will be lost.
            </AlertDialogDescription>
          </AlertDialogContent>
        </AlertDialog>
      </GroveProvider>,
    );

    expect(root).toContainElement(screen.getByRole("alertdialog"));
    root.remove();
  });

  it("renders a custom cancel label without a GroveProvider", async () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogTitle>Leave this page?</AlertDialogTitle>
          <AlertDialogDescription>
            Unsaved changes will be lost.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay</AlertDialogCancel>
            <AlertDialogAction>Leave</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );

    expect(await screen.findByRole("button", { name: "Stay" })).toHaveFocus();
  });
});

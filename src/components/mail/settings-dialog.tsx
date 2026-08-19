"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MailSettings } from "@/components/mail/types";
import type { Theme } from "@/components/mail/theme";
import { useTheme } from "@/components/mail/use-theme";
import { cn } from "@/lib/utils";

const THEME_OPTIONS: { value: Theme; label: string }[] = [
  { value: "light", label: "Day" },
  { value: "dark", label: "Night" },
  { value: "system", label: "Match system" },
];

type SettingsDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  settings: MailSettings;
  onSettingsChange: (settings: MailSettings) => void;
};

export function SettingsDialog(props: SettingsDialogProps) {
  const { theme, setTheme } = useTheme();

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
        </DialogHeader>

        <div className="border-t border-rule pt-4">
          <span className="spine-label">Paper</span>
          <div className="mt-2 flex border border-rule">
            {THEME_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={theme === option.value}
                onClick={() => setTheme(option.value)}
                className={cn(
                  "flex-1 border-r border-rule px-2 py-2 text-[13px] last:border-r-0 transition-colors",
                  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                  theme === option.value
                    ? "bg-ink font-medium text-leaf"
                    : "hover:bg-row-hover",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <label className="mt-5 flex items-start gap-3 border-t border-rule pt-4">
          <input
            type="checkbox"
            className="mt-0.5 size-4 accent-[var(--ink)]"
            checked={props.settings.autoCheckEnabled}
            onChange={(event) => props.onSettingsChange({
              ...props.settings,
              autoCheckEnabled: event.target.checked,
            })}
          />
          <span className="min-w-0">
            <span className="block text-sm">Check for new mail every minute</span>
            <span className="mt-0.5 block text-[13px] text-graphite">
              Applies to the mailbox you have open.
            </span>
          </span>
        </label>

        <DialogFooter>
          <Button onClick={() => props.onOpenChange(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

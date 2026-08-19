"use client";

import { Monitor, Moon, RefreshCw, Sun } from "lucide-react";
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

const THEME_OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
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
        <div className="rounded-[8px] border p-3">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Moon className="size-4 text-muted-foreground" />
            Appearance
          </span>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {THEME_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={theme === option.value}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border px-2 py-2 text-xs font-medium",
                  theme === option.value
                    ? "border-transparent bg-brand-subtle text-brand-subtle-foreground"
                    : "hover:bg-accent",
                )}
                onClick={() => setTheme(option.value)}
              >
                <option.icon className="size-4" />
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <label className="flex cursor-pointer items-start gap-3 rounded-[8px] border p-3">
          <input
            type="checkbox"
            className="mt-1 size-4 cursor-pointer accent-[var(--brand)]"
            checked={props.settings.autoCheckEnabled}
            onChange={(event) => props.onSettingsChange({
              ...props.settings,
              autoCheckEnabled: event.target.checked,
            })}
          />
          <span className="min-w-0">
            <span className="flex items-center gap-2 text-sm font-medium">
              <RefreshCw className="size-4 text-muted-foreground" />
              Check mail every minute
            </span>
            <span className="mt-1 block text-xs leading-5 text-muted-foreground">
              Runs quietly in the background for the active folder.
            </span>
          </span>
        </label>
        <DialogFooter>
          <Button className="cursor-pointer" onClick={() => props.onOpenChange(false)}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

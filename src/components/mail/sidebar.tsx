"use client";

import { Info, Plus, Settings, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MailAccount, Mailbox } from "@/components/mail/types";
import { maskKey } from "@/components/mail/storage";
import { emailAddress } from "@/components/mail/format";
import { cn } from "@/lib/utils";

type SidebarProps = {
  accounts: MailAccount[];
  activeAccountId: string | null;
  mailbox: Mailbox;
  loading: boolean;
  counts: { inbox: number | null; sent: number | null };
  onSelectAccount: (id: string) => void;
  onMailboxChange: (mailbox: Mailbox) => void;
  onAddAccount: () => void;
  onShowInfo: () => void;
  onShowSettings: () => void;
  onRemoveAccount: (id: string) => void;
};

export function Sidebar(props: SidebarProps) {
  const activeAccount = props.accounts.find((account) => account.id === props.activeAccountId);

  const mailboxRow = (mailbox: Mailbox, label: string, count: number | null) => {
    const selected = props.mailbox === mailbox;
    return (
      <button
        key={mailbox}
        aria-current={selected ? "page" : undefined}
        onClick={() => props.onMailboxChange(mailbox)}
        className={cn(
          "flex w-full items-baseline justify-between gap-3 border-b border-rule px-4 py-2.5 text-left",
          "transition-colors hover:bg-row-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          selected ? "bg-leaf" : "text-graphite",
        )}
      >
        <span className={cn("text-sm", selected && "font-semibold text-ink")}>{label}</span>
        <span className={cn("docket tabular-nums", selected ? "text-ink" : "text-graphite")}>
          {props.loading && selected ? "··" : count ?? ""}
        </span>
      </button>
    );
  };

  return (
    <aside className="hidden h-full w-[236px] shrink-0 flex-col border-r border-rule bg-stock md:flex">
      <div className="border-b border-rule px-4 py-4">
        <div className="text-[15px] font-semibold leading-none tracking-tight">Resend Mail</div>
        <div className="docket mt-1.5 truncate text-graphite">
          {activeAccount ? emailAddress(activeAccount.fromAddress || activeAccount.label) : "no account"}
        </div>
      </div>

      <div className="border-b border-rule">
        {mailboxRow("inbox", "Inbox", props.counts.inbox)}
        {mailboxRow("sent", "Sent", props.counts.sent)}
      </div>

      <div className="spine-label px-4 pb-2 pt-5">Accounts</div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        {props.accounts.map((account) => {
          const selected = account.id === props.activeAccountId;
          return (
            <div key={account.id} className="group flex items-stretch">
              <button
                onClick={() => props.onSelectAccount(account.id)}
                className={cn(
                  "flex min-w-0 flex-1 flex-col gap-0.5 border-l-2 py-2 pl-3 pr-2 text-left",
                  "transition-colors hover:bg-row-hover focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                  selected ? "border-l-ink bg-leaf" : "border-l-transparent",
                )}
              >
                <span className="truncate text-[13px] font-medium">{account.label}</span>
                <span className="docket truncate text-graphite">
                  {account.source === "env" ? "server key" : maskKey(account.apiKey)}
                </span>
              </button>
              {account.source === "local" ? (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  className="mr-1 self-center opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                  onClick={() => props.onRemoveAccount(account.id)}
                  aria-label={`Remove ${account.label}`}
                >
                  <Trash2 className="size-3.5" />
                </Button>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center gap-1 border-t border-rule p-2">
        <Button size="sm" variant="ghost" className="flex-1 justify-start" onClick={props.onAddAccount}>
          <Plus className="size-3.5" />
          Add account
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={props.onShowInfo}
          disabled={!activeAccount}
          aria-label="Account details"
        >
          <Info className="size-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" onClick={props.onShowSettings} aria-label="Settings">
          <Settings className="size-3.5" />
        </Button>
      </div>
    </aside>
  );
}

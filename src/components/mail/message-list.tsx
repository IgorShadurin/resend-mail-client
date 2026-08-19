"use client";

import { useMemo, useState } from "react";
import { Paperclip, Search, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { EmailSummary } from "@/lib/resend/types";
import type { Mailbox } from "@/components/mail/types";
import { clockTime, emailAddress, senderName } from "@/components/mail/format";
import { cn } from "@/lib/utils";

type MessageListProps = {
  messages: EmailSummary[];
  selectedId?: string;
  mailbox: Mailbox;
  loading: boolean;
  readIds?: Set<string>;
  manualSentIds?: Set<string>;
  onMarkAllRead?: () => void;
  onSelect: (id: string) => void;
  onMailboxChange?: (mailbox: Mailbox) => void;
  onShowSettings?: () => void;
};

export function MessageList(props: MessageListProps) {
  const [query, setQuery] = useState("");
  const readIds = props.readIds ?? new Set<string>();
  const manualSentIds = props.manualSentIds ?? new Set<string>();
  const unreadCount = props.messages.filter((message) => !readIds.has(message.id)).length;
  const visibleMessages = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return props.messages;
    return props.messages.filter((message) => (
      message.subject.toLowerCase().includes(normalized) ||
      message.from.toLowerCase().includes(normalized) ||
      message.to.join(" ").toLowerCase().includes(normalized)
    ));
  }, [props.messages, query]);

  const tally = props.loading
    ? "checking"
    : props.mailbox === "inbox"
      ? `${props.messages.length} held · ${unreadCount} unread`
      : `${props.messages.length} held`;

  return (
    <section className="flex h-full w-full flex-col border-r border-rule bg-leaf">
      <header className="border-b border-rule px-4 py-3">
        {/* Below md the spine is gone, so the mailbox switch lives here. */}
        <div className="mb-3 flex items-center justify-between gap-2 md:hidden">
          <div className="flex border border-rule">
            {(["inbox", "sent"] as const).map((box) => (
              <button
                key={box}
                onClick={() => props.onMailboxChange?.(box)}
                aria-current={props.mailbox === box ? "page" : undefined}
                className={cn(
                  "border-r border-rule px-3 py-1 text-[13px] last:border-r-0",
                  props.mailbox === box ? "bg-ink font-medium text-leaf" : "text-graphite",
                )}
              >
                {box === "inbox" ? "Inbox" : "Sent"}
              </button>
            ))}
          </div>
          <Button size="icon-sm" variant="ghost" onClick={props.onShowSettings} aria-label="Settings">
            <Settings className="size-3.5" />
          </Button>
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-base font-semibold tracking-tight">
            {props.mailbox === "inbox" ? "Inbox" : "Sent"}
          </h2>
          {props.mailbox === "inbox" && unreadCount > 0 ? (
            <Button
              size="xs"
              variant="ghost"
              className="text-graphite"
              disabled={props.loading}
              onClick={props.onMarkAllRead}
            >
              Mark all read
            </Button>
          ) : null}
        </div>
        <p className="docket mt-0.5 text-graphite">{tally}</p>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-graphite" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sender or subject"
            aria-label="Search mail"
            className="h-8 border-rule bg-stock pl-8 text-[13px] placeholder:text-graphite"
          />
        </div>
      </header>

      <ScrollArea className="flex-1">
        {props.loading ? <LoadingRows /> : null}

        {!props.loading && visibleMessages.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-graphite">
            {query ? "No message matches that search." : "Nothing in this mailbox yet."}
          </p>
        ) : null}

        {!props.loading && visibleMessages.map((message) => {
          const unread = props.mailbox === "inbox" && !readIds.has(message.id);
          const manuallySent = props.mailbox === "sent" && manualSentIds.has(message.id);
          const selected = message.id === props.selectedId;
          const counterparty = props.mailbox === "sent"
            ? emailAddress(message.to[0] || "")
            : senderName(message.from);

          return (
            <button
              key={message.id}
              onClick={() => props.onSelect(message.id)}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "flex w-full items-stretch gap-3 border-b border-rule pr-3 text-left transition-colors",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                selected ? "bg-row-selected" : "hover:bg-row-hover",
              )}
            >
              {/* One bit of state, one place to read it. */}
              <span
                aria-hidden
                className={cn(
                  "w-[3px] shrink-0",
                  unread ? "bg-post" : manuallySent ? "bg-air" : "bg-transparent",
                )}
              />
              <span className="min-w-0 flex-1 py-2.5">
                <span className="flex items-baseline justify-between gap-2">
                  <span className={cn("truncate text-[13px]", unread ? "font-semibold" : "text-graphite")}>
                    {counterparty}
                  </span>
                  <span className="docket shrink-0 tabular-nums text-graphite">
                    {clockTime(message.createdAt)}
                  </span>
                </span>
                <span className="mt-0.5 flex items-center gap-1.5">
                  <span className={cn("min-w-0 flex-1 truncate text-sm", unread ? "font-medium" : "text-foreground/75")}>
                    {message.subject || "(no subject)"}
                  </span>
                  {message.attachmentsCount > 0 ? (
                    <Paperclip className="size-3 shrink-0 text-graphite" aria-label="Has attachments" />
                  ) : null}
                </span>
              </span>
            </button>
          );
        })}
      </ScrollArea>
    </section>
  );
}

function LoadingRows() {
  return (
    <div aria-busy="true" aria-label="Loading messages">
      {Array.from({ length: 7 }).map((_, index) => (
        <div key={index} className="flex flex-col gap-2 border-b border-rule px-4 py-3.5">
          <div className="h-2.5 w-1/3 bg-muted" />
          <div className="h-2.5 w-3/4 bg-muted" />
        </div>
      ))}
    </div>
  );
}

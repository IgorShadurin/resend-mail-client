"use client";

import { ArrowLeft, Info, Loader2, Mail, MailOpen, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { EmailDetail } from "@/lib/resend/types";
import type { Mailbox } from "@/components/mail/types";
import {
  domainOf,
  emailAddress,
  fullDate,
  previewText,
} from "@/components/mail/format";
import { ReplyBox } from "@/components/mail/reply-box";
import { Postmark } from "@/components/mail/postmark";

type MessageViewProps = {
  message: EmailDetail | null;
  mailbox: Mailbox;
  loading: boolean;
  isRead: boolean;
  isManuallySent: boolean;
  onShowInfo: () => void;
  onToggleRead: () => void;
  onSendReply: (text: string) => Promise<void>;
  onBack: () => void;
};

export function MessageView(props: MessageViewProps) {
  if (props.loading) {
    return (
      <section className="flex h-full flex-1 items-center justify-center bg-leaf">
        <Loader2 className="size-5 animate-spin text-graphite" />
        <span className="sr-only">Opening message</span>
      </section>
    );
  }

  if (!props.message) {
    return (
      <section className="flex h-full flex-1 items-center justify-center bg-leaf p-8">
        <p className="docket text-graphite">no message open</p>
      </section>
    );
  }

  const message = props.message;
  const outbound = props.mailbox === "sent";
  const bodyText = previewText(message.text, message.html);
  const handledDomain = domainOf(outbound ? message.from : message.to[0] || message.from);

  return (
    <section className="flex h-full min-h-0 flex-1 flex-col bg-leaf">
      <header className="flex shrink-0 items-start justify-between gap-3 border-b border-rule px-4 py-3 md:gap-4 md:px-6 md:py-4">
        <Button
          size="icon"
          variant="ghost"
          className="-ml-1.5 shrink-0 md:hidden"
          onClick={props.onBack}
          aria-label="Back to list"
        >
          <ArrowLeft className="size-4" />
        </Button>
        <h1 className="min-w-0 flex-1 text-[17px] font-semibold leading-tight tracking-tight md:text-[22px]">
          {message.subject || "(no subject)"}
        </h1>
        {/* Narrow screens keep the same actions, reduced to their icons. */}
        <div className="flex shrink-0 items-center gap-0.5 md:gap-1">
          {!outbound ? (
            <Button
              size="sm"
              variant="ghost"
              className="size-8 p-0 md:h-7 md:w-auto md:px-2.5"
              onClick={props.onToggleRead}
              aria-label={props.isRead ? "Mark unread" : "Mark read"}
            >
              {props.isRead ? <Mail className="size-4 md:size-3.5" /> : <MailOpen className="size-4 md:size-3.5" />}
              <span className="hidden md:inline">{props.isRead ? "Mark unread" : "Mark read"}</span>
            </Button>
          ) : null}
          <Button
            size="sm"
            variant="ghost"
            className="size-8 p-0 md:h-7 md:w-auto md:px-2.5"
            onClick={props.onShowInfo}
            aria-label="Account and message record"
          >
            <Info className="size-4 md:hidden" />
            <span className="hidden md:inline">Account</span>
          </Button>
        </div>
      </header>

      <ScrollArea className="min-h-0 flex-1 overscroll-contain">
        <div className="mx-auto max-w-[46rem] px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-6 md:py-6">
          {/* The docket: everything the machine knows, stated plainly. */}
          <div className="flex items-start justify-between gap-4 border-b border-rule pb-5 md:gap-8 md:pb-6">
            <dl className="docket grid min-w-0 flex-1 grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 md:grid-cols-[3.5rem_minmax(0,1fr)]">
              <dt className="text-graphite">From</dt>
              <dd className="truncate">{emailAddress(message.from)}</dd>
              <dt className="text-graphite">To</dt>
              <dd className="truncate">{message.to.map(emailAddress).join(", ")}</dd>
              {message.replyTo.length > 0 ? (
                <>
                  <dt className="text-graphite">Reply to</dt>
                  <dd className="truncate">{message.replyTo.map(emailAddress).join(", ")}</dd>
                </>
              ) : null}
              <dt className="text-graphite">Date</dt>
              <dd>{fullDate(message.createdAt)}</dd>
              <dt className="text-graphite">Id</dt>
              <dd className="truncate text-graphite">{message.id}</dd>
            </dl>
            <Postmark
              date={message.createdAt}
              domain={handledDomain}
              direction={outbound ? "sent" : "received"}
            />
          </div>

          {message.attachmentsCount > 0 ? (
            <p className="docket flex items-center gap-1.5 pt-4 text-graphite">
              <Paperclip className="size-3" />
              {message.attachmentsCount} attachment{message.attachmentsCount === 1 ? "" : "s"}
            </p>
          ) : null}

          <Tabs
            key={message.id}
            defaultValue={message.html ? "html" : "text"}
            className="pt-5"
          >
            <TabsList variant="line" className="h-auto gap-5 p-0">
              <ReaderTab value="html" disabled={!message.html}>HTML</ReaderTab>
              <ReaderTab value="text">Text</ReaderTab>
            </TabsList>
            <TabsContent value="html">
              <iframe
                title="Message HTML"
                sandbox=""
                srcDoc={message.html || ""}
                className="mt-5 h-[60vh] min-h-80 w-full border border-rule bg-white"
              />
            </TabsContent>
            <TabsContent value="text">
              <pre className="letter mt-5 whitespace-pre-wrap break-words">{bodyText}</pre>
            </TabsContent>
          </Tabs>

          <div className="mt-8 border-t border-rule pt-6">
            {outbound ? (
              <p className="docket text-graphite">
                You can only reply to mail you received.
              </p>
            ) : (
              <ReplyBox onSend={props.onSendReply} />
            )}
          </div>
        </div>
      </ScrollArea>
    </section>
  );
}

function ReaderTab({
  value,
  disabled,
  children,
}: {
  value: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <TabsTrigger
      value={value}
      disabled={disabled}
      className="spine-label h-auto flex-none px-0 pb-1 hover:text-ink data-active:text-ink"
    >
      {children}
    </TabsTrigger>
  );
}

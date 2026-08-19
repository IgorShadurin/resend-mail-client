"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import type { AccountInfo, EmailDetail } from "@/lib/resend/types";
import { bytes } from "@/components/mail/format";

type ApiDetailsProps = {
  accountInfo: AccountInfo | null;
  message: EmailDetail | null;
};

export function ApiDetails({ accountInfo, message }: ApiDetailsProps) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-8 p-5">
        <Block title="Account">
          {!accountInfo ? (
            <Empty>Nothing loaded yet.</Empty>
          ) : (
            <>
              <Row label="Sender" value={accountInfo.suggestedFrom || "none set"} />
              {accountInfo.domains.map((domain) => (
                <Row
                  key={domain.id}
                  label={domain.name}
                  value={`${domain.status} · sends ${domain.sending} · receives ${domain.receiving}`}
                />
              ))}
              {accountInfo.domains.length === 0 ? <Empty>No domains on this key.</Empty> : null}
              {accountInfo.apiKeys.map((key) => (
                <Row key={key.id} label={key.name} value={key.id} />
              ))}
            </>
          )}
        </Block>

        <Block title="Message">
          {!message ? (
            <Empty>Open a message to see its record.</Empty>
          ) : (
            <>
              <Row label="Id" value={message.id} />
              <Row label="Message-Id" value={message.messageId || "none"} />
              <Row label="Raw MIME" value={message.rawDownloadUrl || "none"} />
              {message.attachments.map((attachment) => (
                <Row
                  key={attachment.id}
                  label={attachment.filename || attachment.id}
                  value={`${attachment.contentType} · ${bytes(attachment.size)}`}
                />
              ))}
            </>
          )}
        </Block>

        {message ? (
          <Block title="Headers">
            <pre className="docket max-h-72 overflow-auto whitespace-pre-wrap bg-stock p-3 leading-5">
              {JSON.stringify(message.headers, null, 2)}
            </pre>
          </Block>
        ) : null}
      </div>
    </ScrollArea>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="spine-label border-b border-rule pb-2">{title}</h3>
      <div className="pt-1">{children}</div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 border-b border-rule py-2">
      <span className="docket truncate text-graphite">{label}</span>
      <span className="docket break-all">{value}</span>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-2 text-sm text-graphite">{children}</p>;
}

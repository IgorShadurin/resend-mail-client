"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type ReplyBoxProps = {
  disabled?: boolean;
  onSend: (text: string) => Promise<void>;
};

export function ReplyBox({ disabled, onSend }: ReplyBoxProps) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  async function submit() {
    if (!text.trim()) return;
    setSending(true);
    try {
      await onSend(text);
      setText("");
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <label className="spine-label block pb-2" htmlFor="reply-body">
        Reply
      </label>
      <Textarea
        id="reply-body"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write your reply"
        className="letter min-h-32 w-full resize-y border-rule bg-stock/50 p-3"
        disabled={disabled || sending}
      />
      <div className="mt-3 flex justify-end">
        <Button size="sm" onClick={submit} disabled={disabled || sending || !text.trim()}>
          {sending ? "Sending" : "Send reply"}
        </Button>
      </div>
    </div>
  );
}

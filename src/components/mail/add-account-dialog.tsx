"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { MailAccount } from "@/components/mail/types";

type AddAccountDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (account: MailAccount) => void;
};

export function AddAccountDialog({ open, onOpenChange, onAdd }: AddAccountDialogProps) {
  const [label, setLabel] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [fromAddress, setFromAddress] = useState("");

  function submit() {
    const nextLabel = label.trim() || "Resend account";
    const key = apiKey.trim();
    if (!key) return;

    onAdd({
      id: crypto.randomUUID(),
      label: nextLabel,
      source: "local",
      apiKey: key,
      fromAddress: fromAddress.trim() || undefined,
      createdAt: new Date().toISOString(),
    });

    setLabel("");
    setApiKey("");
    setFromAddress("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add account</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <label className="block">
            <span className="spine-label block pb-1.5">Name</span>
            <Input
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              placeholder="Support inbox"
            />
          </label>

          <label className="block">
            <span className="spine-label block pb-1.5">Full access API key</span>
            <Input
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              placeholder="re_..."
              type="password"
            />
          </label>

          <label className="block">
            <span className="spine-label block pb-1.5">Reply address</span>
            <Input
              value={fromAddress}
              onChange={(event) => setFromAddress(event.target.value)}
              placeholder="Name <support@example.com>"
            />
          </label>

          <p className="text-sm leading-6 text-muted-foreground">
            The key stays in this browser. Replies are sent from the address above, so it
            has to be one your Resend domain is verified to send from.
          </p>
        </div>

        <DialogFooter>
          <Button
           
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button onClick={submit} disabled={!apiKey.trim()}>
            Add account
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

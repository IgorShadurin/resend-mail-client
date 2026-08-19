"use client";

import { Button } from "@/components/ui/button";

type EmptyStartProps = {
  envAvailable: boolean;
  onUseEnv: () => void;
  onAddAccount: () => void;
};

export function EmptyStart({ envAvailable, onUseEnv, onAddAccount }: EmptyStartProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stock px-5 py-12">
      <section className="w-full max-w-xl border border-rule bg-leaf px-7 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Resend Mail</h1>
        <p className="mt-1.5 text-sm text-graphite">
          Read and answer the mail Resend receives for your domains.
        </p>

        <dl className="docket mt-7 grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-rule pt-6 leading-5">
          <dt className="text-graphite">Needs</dt>
          <dd>A Resend API key with full access. Receiving, domains, and sending all run through it.</dd>
          <dt className="text-graphite">Keys</dt>
          <dd>A key you paste here stays in this browser. A key in .env stays on the server.</dd>
        </dl>

        <div className="mt-8 flex flex-wrap gap-2">
          {envAvailable ? <Button onClick={onUseEnv}>Use the key in .env</Button> : null}
          <Button variant={envAvailable ? "outline" : "default"} onClick={onAddAccount}>
            Add account
          </Button>
        </div>
      </section>
    </main>
  );
}

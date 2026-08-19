"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type NoticeBannerProps = {
  error: string | null;
  notice: string | null;
  onClose: () => void;
};

export function NoticeBanner(props: NoticeBannerProps) {
  if (!props.error && !props.notice) return null;

  return (
    <div
      role="status"
      className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 border-b border-rule bg-stock px-6 py-2"
    >
      <p className="flex min-w-0 items-baseline gap-2 text-[13px]">
        <span className="spine-label shrink-0">{props.error ? "Error" : "Done"}</span>
        <span className={props.error ? "text-post" : undefined}>
          {props.error || props.notice}
        </span>
      </p>
      <Button size="icon-xs" variant="ghost" onClick={props.onClose} aria-label="Dismiss">
        <X className="size-3.5" />
      </Button>
    </div>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type MarkAllReadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

export function MarkAllReadDialog(props: MarkAllReadDialogProps) {
  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Mark everything read?</DialogTitle>
        </DialogHeader>
        <p className="text-sm leading-6 text-muted-foreground">
          Every message loaded in this inbox is marked read. Read state lives in this
          browser, so other devices keep their own.
        </p>
        <DialogFooter>
          <Button
           
            variant="outline"
            onClick={() => props.onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button onClick={props.onConfirm}>Mark all read</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

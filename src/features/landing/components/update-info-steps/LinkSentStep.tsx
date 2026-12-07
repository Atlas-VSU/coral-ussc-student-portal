"use client";

import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface LinkSentStepProps {
  sentToDisplay: string;
  isEmailChange: boolean;
  onClose: () => void;
}

export function LinkSentStep({
  sentToDisplay,
  isEmailChange,
  onClose,
}: LinkSentStepProps) {
  return (
    <>
      <DialogHeader className="items-center text-center relative z-10">
        <DialogTitle className="text-2xl font-extrabold bg-linear-to-r from-brand-leaf to-brand-green text-transparent bg-clip-text w-full text-center">
          {isEmailChange ? "Verification Link Sent" : "Update Link Sent"}
        </DialogTitle>
        <DialogDescription className="text-muted-foreground text-sm max-w-sm">
          We&apos;ve sent a {isEmailChange ? "verification" : "record update"} link to:{" "}
          <span className="font-bold text-foreground font-mono break-all">{sentToDisplay}</span>.
          Click the link in the email to continue.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 mt-6">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 text-center">
          Please have a clear copy of your <strong>COR (PDF, PNG, or JPG)</strong> ready when you
          open the link so an officer can verify and approve your{" "}
          {isEmailChange ? "email and record update" : "record update"}.
        </div>
        <p className="text-xs text-center text-muted-foreground">
          If you didn&apos;t receive the email, please check your spam folder or try again in a few
          minutes.
        </p>
        <Button
          onClick={onClose}
          className="w-full bg-linear-to-r from-brand-leaf to-brand-green hover:brightness-105"
        >
          Close
        </Button>
      </div>
    </>
  );
}

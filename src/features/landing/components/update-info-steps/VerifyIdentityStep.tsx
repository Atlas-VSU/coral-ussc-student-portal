"use client";

import { Loader2 } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProgramOption } from "../../types";

export interface VerifyFormData {
  studentId: string;
  programId: string;
}

interface VerifyIdentityStepProps {
  form: UseFormReturn<VerifyFormData>;
  programs: ProgramOption[];
  isLoadingPrograms: boolean;
  programLoadError: string | null;
  isVerifying: boolean;
  verifyError: string | null;
  onSubmit: (data: VerifyFormData) => void;
  onCancel: () => void;
}

export function VerifyIdentityStep({
  form,
  programs,
  isLoadingPrograms,
  programLoadError,
  isVerifying,
  verifyError,
  onSubmit,
  onCancel,
}: VerifyIdentityStepProps) {
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors },
  } = form;

  const programValue = watch("programId");

  return (
    <>
      <DialogHeader className="items-center text-center relative z-10">
        <DialogTitle className="text-2xl font-extrabold bg-linear-to-r from-brand-leaf to-brand-green text-transparent bg-clip-text w-full text-center">
          Verify Your Identity
        </DialogTitle>
        <DialogDescription className="text-muted-foreground text-sm max-w-sm text-center text-brand-green">
          Enter your Student ID and currently registered program to locate your record.
        </DialogDescription>
      </DialogHeader>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-6">
        <div className="space-y-2">
          <Label className="text-brand-green font-bold text-sm">Student ID</Label>
          <Input {...register("studentId")} placeholder="25-1-12345" disabled={isVerifying} />
          {errors.studentId ? (
            <p className="text-xs text-destructive">{errors.studentId.message}</p>
          ) : (
            <p className="text-xs text-brand-green/90">Format: XX-X-XXXXX</p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-brand-green font-bold text-sm">Current Program</Label>
          <Select
            disabled={isLoadingPrograms || isVerifying}
            value={programValue}
            onValueChange={(val) => {
              setValue("programId", val, { shouldValidate: true });
              clearErrors("programId");
            }}
          >
            <SelectTrigger
              className={`w-full truncate ${errors.programId ? "border-destructive" : ""}`}
            >
              <SelectValue
                placeholder={
                  isLoadingPrograms ? "Loading programs…" : "Select your current program"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {programs.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Select the program currently listed on your portal record (even if you plan to change it).
          </p>
          {programLoadError && (
            <p className="text-xs text-warning-foreground">{programLoadError}</p>
          )}
          {errors.programId && (
            <p className="text-xs text-destructive">{errors.programId.message}</p>
          )}
        </div>

        {verifyError && (
          <p className="text-sm text-destructive rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 font-medium">
            {verifyError}
          </p>
        )}

        <div className="flex flex-col gap-3 pt-3">
          <Button
            type="submit"
            disabled={isVerifying}
            className="w-full bg-linear-to-r from-brand-leaf to-brand-green hover:brightness-105"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Verifying…
              </>
            ) : (
              "Verify Identity"
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isVerifying}
            className="w-full"
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}

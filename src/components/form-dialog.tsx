"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const DemoForm = dynamic(() => import("@/components/demo-forms").then((mod) => mod.DemoForm), {
  ssr: false,
  loading: () => <p role="status" className="muted">Preparing the sample form…</p>,
});

const titles = { enquiry: "Admission Enquiry", visit: "Campus Visit Booking" } as const;

export function FormDialog({ kind, label, variant = "outline" }: {
  kind: keyof typeof titles;
  label: string;
  variant?: "primary" | "outline" | "light";
}) {
  const [open, setOpen] = useState(false);

  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild><Button variant={variant}>{label}</Button></DialogTrigger>
    <DialogContent title={titles[kind]} description="Preview the BMM form with fictional information.">
      {open && <DemoForm kind={kind} onCancel={() => setOpen(false)} />}
    </DialogContent>
  </Dialog>;
}

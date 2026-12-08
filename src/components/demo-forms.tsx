"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clipboard, LoaderCircle } from "lucide-react";
import { useForm, type UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { applicationSteps, demoForms, type DemoFormKind, type Field } from "@/lib/form-fields";

type Values = Record<string, string | boolean>;
type Submission = "idle" | "busy" | "error" | "success" | "cleared";

const defaultValues = (fields: Field[]): Values =>
  Object.fromEntries(fields.map((field) => [field.name, field.type === "checkbox" ? false : ""]));

function localDate(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}

function sampleValues(fields: Field[]): Values {
  return Object.fromEntries(fields.map((field) => [field.name, field.name === "preferredDate" ? localDate(7) : field.sample]));
}

function check(value: string | boolean, field: Field) {
  if (field.type === "checkbox") return !field.required || value === true || "Select this checkbox to continue.";
  const input = typeof value === "string" ? value.trim() : "";
  if (!input) return !field.required || "This field is required.";
  if (field.type === "email" && !z.email().safeParse(input).success) return "Enter an email such as demo@example.test.";
  if (field.type === "tel" && !z.string().regex(/^\+?[\d ()-]{7,18}$/).safeParse(input).success) return "Enter a sample phone number with 7 to 18 characters.";
  if (field.type === "number" && !z.coerce.number().int().positive().safeParse(input).success) return "Enter a whole number greater than zero.";
  if (field.type === "select" && !field.options?.includes(input)) return "Choose one of the listed options.";
  if (field.type === "date" && !z.iso.date().safeParse(input).success) return "Enter a valid date.";
  if (field.name === "preferredDate" && input < localDate()) return "Choose today or a future date.";
  if (field.name === "birth" && input > localDate()) return "Choose a date in the past.";
  return true;
}

function FormFields({ fields, form, prefix }: { fields: Field[]; form: UseFormReturn<Values>; prefix: string }) {
  return <div className="form-fields">
    {fields.map((field) => {
      const id = prefix + "-" + field.name;
      const error = form.formState.errors[field.name]?.message;
      const input = {
        id,
        "aria-required": field.required || undefined,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? id + "-error" : undefined,
        ...form.register(field.name, { validate: (value) => check(value, field) }),
      };
      const label = <>{field.label}{field.required && <span aria-hidden="true" className="required-mark"> *</span>}</>;
      return <div key={field.name} className={`control-group${field.wide ? " form-wide" : ""}`}>
        {field.type === "checkbox" ? <label className="checkbox-line" htmlFor={id}><input type="checkbox" {...input} /><span>{label}</span></label> : <>
          <label htmlFor={id}>{label}</label>
          {field.type === "select" ? <select className="control" {...input}><option value="">Choose an option</option>
            {field.options?.map((option) => <option key={option}>{option}</option>)}</select>
          : field.type === "textarea" ? <textarea className="control" rows={4} maxLength={600} {...input} />
          : <input className="control" type={field.type ?? "text"} min={field.name === "preferredDate" ? localDate() : field.type === "number" ? 1 : undefined}
              max={field.name === "birth" ? localDate() : undefined} autoComplete="off" {...input} />}
        </>}
        {error && <p id={id + "-error"} className="form-error" role="alert">{error}</p>}
      </div>;
    })}
  </div>;
}

function useDemoStatus() {
  const [status, setStatus] = useState<Submission>("idle");
  const generation = useRef(0);
  async function submit(fail: boolean, complete: () => void) {
    const current = ++generation.current;
    setStatus("busy");
    await new Promise((resolve) => setTimeout(resolve, 440));
    if (current !== generation.current) return;
    if (fail) { setStatus("error"); return; }
    complete();
    setStatus("success");
  }
  return { status, submit, cancel: () => { generation.current++; setStatus("cleared"); }, resetStatus: () => setStatus("idle") };
}

function ResultMessage({ status }: { status: Submission }) {
  if (status === "error") return <p className="form-error form-message" role="alert">Simulated submission error. Turn off error simulation and try again.</p>;
  if (status === "cleared") return <p className="notice" role="status">Sample details cleared.</p>;
  if (status === "busy") return <p className="muted" role="status">Simulating submission…</p>;
  return null;
}

function Success({ onReset }: { onReset: () => void }) {
  return <div className="form-success" role="status">
    <CheckCircle2 aria-hidden="true" size={32} /><h2>Simulation complete</h2>
    <p>No information was sent to the school. Sample details have been cleared.</p>
    <Button type="button" variant="outline" onClick={onReset}>Start another demo</Button>
  </div>;
}

function FormIntro({ onSample }: { onSample: () => void }) {
  return <div className="form-intro">
    <div><p className="notice">Prototype. Use fictional details only. Your entries stay in this page and nothing is sent.</p>
      <p className="form-required">Fields marked * are required.</p></div>
    <Button variant="outline" type="button" onClick={onSample}><Clipboard aria-hidden="true" />Use sample details</Button>
  </div>;
}

export function DemoForm({ kind, onCancel }: { kind: DemoFormKind; onCancel?: () => void }) {
  const { title, verb, fields } = demoForms[kind];
  const form = useForm<Values>({ defaultValues: defaultValues(fields), mode: "onTouched" });
  const id = useId();
  const [simulateError, setSimulateError] = useState(false);
  const { status, submit, cancel, resetStatus } = useDemoStatus();
  if (status === "success") return <Success onReset={resetStatus} />;
  const clear = () => { form.reset(defaultValues(fields)); setSimulateError(false); cancel(); onCancel?.(); };
  return <form id={id} className="demo-form" noValidate autoComplete="off" onSubmit={form.handleSubmit(() =>
    submit(simulateError, () => form.reset(defaultValues(fields))))}>
    <h2>{title}</h2>
    <FormIntro onSample={() => { if (status !== "busy") { form.reset(sampleValues(fields)); resetStatus(); } }} />
    <fieldset disabled={status === "busy"}>
      <legend className="sr-only">{title} sample fields</legend>
      <FormFields fields={fields} form={form} prefix={id} />
      <label className="checkbox-line simulation"><input type="checkbox" checked={simulateError} onChange={(e) => setSimulateError(e.target.checked)} />Simulate a submission error</label>
    </fieldset>
    <ResultMessage status={status} />
    <div className="form-footer">
      <Button type="submit" disabled={status === "busy"}>{status === "busy" ? <><LoaderCircle className="spin" aria-hidden="true" />Simulating…</> : <>{verb}<ArrowRight aria-hidden="true" /></>}</Button>
      <Button type="button" variant="outline" onClick={clear}>Cancel</Button>
    </div>
  </form>;
}

const allSteps = applicationSteps.flatMap((step) => step.fields);

export function ApplicationForm() {
  const form = useForm<Values>({ defaultValues: defaultValues(allSteps), mode: "onTouched" });
  const [index,setIndex] = useState(0);
  const [simulateError,setSimulateError] = useState(false);
  const id = useId();
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const { status, submit, cancel, resetStatus } = useDemoStatus();
  const step = applicationSteps[index];
  const last = index === applicationSteps.length - 1;

  function navigate(next: number) {
    setIndex(next);
    requestAnimationFrame(() => stepHeading.current?.focus());
  }

  async function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!await form.trigger(step.fields.map((field) => field.name), { shouldFocus: true })) return;
    if (last) await submit(simulateError, () => { form.reset(defaultValues(allSteps)); setIndex(0); setSimulateError(false); });
    else navigate(index + 1);
  }
  if (status === "success") return <Success onReset={resetStatus} />;

  return <form className="demo-form application-form" noValidate onSubmit={next} autoComplete="off">
    <div className="application-progress">
      <span>Step {index+1} of {applicationSteps.length}</span>
      <progress aria-label="Application progress" value={index+1} max={applicationSteps.length} />
    </div>
    <h2 ref={stepHeading} tabIndex={-1}>{step.title}</h2>
    <FormIntro onSample={() => { if (status !== "busy") { form.reset(sampleValues(allSteps)); resetStatus(); } }} />
    {index === 4 && <p className="notice">The document controls represent mock uploads. Use the checkboxes to demonstrate attachment states.</p>}
    {last && <dl className="application-review">{allSteps.filter((field) => field.name !== "consent").map((field) => {
      const value = form.getValues(field.name);
      return <div key={field.name}><dt>{field.label}</dt><dd>{value === true ? "Sample attached" : value || "—"}</dd></div>;
    })}</dl>}
    <fieldset disabled={status === "busy"}>
      <legend className="sr-only">{step.title} sample fields</legend>
      <FormFields fields={step.fields} form={form} prefix={id} />
      {last && <label className="checkbox-line simulation"><input type="checkbox" checked={simulateError} onChange={(e) => setSimulateError(e.target.checked)} />Simulate a submission error</label>}
    </fieldset>
    <ResultMessage status={status} />
    <div className="form-footer">
      {index > 0 && <Button type="button" variant="outline" disabled={status === "busy"} onClick={() => navigate(index-1)}><ArrowLeft aria-hidden="true" />Back</Button>}
      <Button type="submit" disabled={status === "busy"}>{status === "busy" ? "Simulating…" : last ? "Simulate Application" : "Continue"}<ArrowRight aria-hidden="true" /></Button>
      <Button type="button" variant="ghost" onClick={() => { form.reset(defaultValues(allSteps)); setSimulateError(false); cancel(); navigate(0); }}>Cancel</Button>
    </div>
  </form>;
}

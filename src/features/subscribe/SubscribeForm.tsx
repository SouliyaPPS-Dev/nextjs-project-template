"use client";
import { useState, Suspense, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormDescription, FormField, FormLabel, FormMessage } from "@/components/ui/form";
import { subscribeAction } from "@/server/actions/subscribe";

const schema = z.object({ email: z.string().email({ message: "Please enter a valid email" }) });
type FormValues = z.infer<typeof schema>;

const SubscribeFormInner = () => {
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const handleSubmit = (values: FormValues) => {
    setResult(null);
    startTransition(async () => {
      const res = await subscribeAction(values);
      if (res.data) {
        setResult(res.data.message);
        form.reset();
        return;
      }
      setResult(res.serverError ?? "Something went wrong");
    });
  };

  return (
    <Form aria-label="Subscribe form" onSubmit={form.handleSubmit(handleSubmit)} className="w-full max-w-md" role="form">
      <FormField>
        <FormLabel htmlFor="email">Email</FormLabel>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          aria-label="Email address"
          aria-describedby="email-description email-error"
          {...form.register("email")}
        />
        <FormDescription id="email-description">We’ll never share your email.</FormDescription>
        <FormMessage id="email-error">{form.formState.errors.email?.message}</FormMessage>
      </FormField>
      <div className="flex items-center gap-3">
        <Button type="submit" aria-label="Subscribe" disabled={isPending}>
          {isPending ? "Submitting…" : "Subscribe"}
        </Button>
        {result && <p role="status" aria-live="polite" className="text-sm text-slate-700">{result}</p>}
      </div>
    </Form>
  );
};

export const SubscribeForm = () => (
  <Suspense fallback={<div className="h-20 w-full animate-pulse rounded-md bg-slate-100" aria-busy="true" aria-label="Loading form" /> }>
    <SubscribeFormInner />
  </Suspense>
);

export default SubscribeForm;


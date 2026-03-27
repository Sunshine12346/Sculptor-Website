"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { contactSchema } from "@/lib/validators/contact.schema"; // Using your existing schema

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      body: "",
    },
  });

  const onSubmit = async (values: any) => {
    try {
      setLoading(true);

      // Submit to your existing POST /api/contact route
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) throw new Error("Failed to send");

      toast.success("Message sent! I will get back to you soon.");
      form.reset();
    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-widest">
                Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Your full name"
                  {...field}
                  className="bg-white border-zinc-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-widest">
                Email Address
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  {...field}
                  className="bg-white border-zinc-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-widest">
                Subject (Optional)
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="What is this regarding?"
                  {...field}
                  className="bg-white border-zinc-200"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="body"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[10px] uppercase tracking-widest">
                Message
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="How can I help you?"
                  rows={6}
                  {...field}
                  className="bg-white border-zinc-200 resize-none"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          disabled={loading}
          type="submit"
          className="w-full bg-black text-white hover:bg-zinc-800 transition py-6 rounded-lg uppercase text-xs tracking-[0.2em]"
        >
          {loading ? (
            "Sending..."
          ) : (
            <span className="flex items-center gap-2">
              Send Message <Send className="h-3 w-3" />
            </span>
          )}
        </Button>
      </form>
    </Form>
  );
}

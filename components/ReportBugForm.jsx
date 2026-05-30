'use client';

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle, Mic, MicOff } from 'lucide-react';
import { toast } from 'sonner';

const initialForm = {
  title: '',
  description: '',
  errorMessage: '',
  priority: 'Medium',
  language: '',
  framework: '',
  expectedBehavior: '',
  actualBehavior: '',
  os: '',
  browser: '',
};

export function ReportBugForm() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const voiceSupported = useMemo(
    () => typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window),
    []
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function toggleVoiceInput() {
    if (!voiceSupported) {
      toast.error('Voice input is not supported in this browser.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setForm((current) => ({
          ...current,
          description: current.description ? `${current.description} ${transcript}` : transcript,
        }));
        toast.success('Voice note added to description.');
      };
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => {
        setIsListening(false);
        toast.error('Voice capture failed. Please try again.');
      };
      recognitionRef.current = recognition;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    recognitionRef.current.start();
    setIsListening(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setIsSubmitting(true);
      const response = await fetch('/api/bugs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to report bug.');
      }

      if (data.duplicateCandidate?.score >= 0.78) {
        toast.warning(`Possible duplicate detected: ${data.duplicateCandidate.title || 'similar bug'} (${Math.round(data.duplicateCandidate.score * 100)}% match)`);
      }

      toast.success('Bug reported and AI suggestion generated.');
      setForm(initialForm);
      router.push('/my-bugs');
      router.refresh();
    } catch (error) {
      toast.error(error.message || 'Something went wrong while saving the bug.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Bug Title
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Example: Save button crashes on empty comment"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Priority
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Language
          <input
            name="language"
            value={form.language}
            onChange={handleChange}
            placeholder="e.g., JavaScript, Python"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Framework
          <input
            name="framework"
            value={form.framework}
            onChange={handleChange}
            placeholder="e.g., React, Django"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          OS
          <input
            name="os"
            value={form.os}
            onChange={handleChange}
            placeholder="e.g., Windows 11, Ubuntu 22.04"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Browser
          <input
            name="browser"
            value={form.browser}
            onChange={handleChange}
            placeholder="e.g., Chrome 121, Edge 120"
            className="rounded-2xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Description
        <textarea
          required
          rows={6}
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Describe what happened, expected behavior, and reproduction steps."
          className="rounded-3xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
        />
      </label>

      <div className="grid gap-5 lg:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Expected Behavior
          <textarea
            rows={3}
            name="expectedBehavior"
            value={form.expectedBehavior}
            onChange={handleChange}
            placeholder="What should happen?"
            className="rounded-3xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-foreground">
          Actual Behavior
          <textarea
            rows={3}
            name="actualBehavior"
            value={form.actualBehavior}
            onChange={handleChange}
            placeholder="What actually happens?"
            className="rounded-3xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={toggleVoiceInput}
          className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm font-medium transition hover:border-sky-500/40 hover:bg-sky-500/10"
        >
          {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          {isListening ? 'Stop voice input' : 'Use voice input'}
        </button>
        <span className="text-sm text-slate-500 dark:text-slate-400">
          Optional: speak the bug details to append them to the description field.
        </span>
      </div>

      <label className="grid gap-2 text-sm font-medium text-foreground">
        Error Message
        <textarea
          rows={4}
          name="errorMessage"
          value={form.errorMessage}
          onChange={handleChange}
          placeholder="Paste the stack trace or terminal error here."
          className="rounded-3xl border border-border/70 bg-background/70 px-4 py-3 text-sm"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-4">
        <div>
          <p className="text-sm font-semibold text-foreground">AI analysis runs right after submit</p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">The system stores the bug with your Clerk user ID and generates a likely cause and suggested fix.</p>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-w-40 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {isSubmitting ? 'Analyzing bug...' : 'Report Bug'}
        </button>
      </div>
    </form>
  );
}

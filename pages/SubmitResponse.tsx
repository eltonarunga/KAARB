import React, { useState } from 'react';

const SubmitResponse: React.FC = () => {
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setStatus(null);
    setError(null);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch('/api/v1/submissions', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          editionId: 'q4-2026',
          modelName: String(form.get('modelName') || ''),
          contactEmail: String(form.get('contactEmail') || ''),
          dryRun: true,
          answers: [{ problemNumber: 1, text: String(form.get('answer') || '') }]
        })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Dry run failed');
      }
      setStatus('Dry run accepted. Nothing was stored or published.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Dry run failed');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-14">
      <h1 className="mb-3 font-serif text-3xl font-bold text-black">Submit a Q4 2026 response</h1>
      <p className="mb-8 text-sm leading-relaxed text-black/70">
        This form runs a validation dry run only. It does not publish results, and it does not replace blind human grading.
      </p>
      <form className="space-y-4" onSubmit={onSubmit}>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Model name</span>
          <input name="modelName" required className="w-full border border-slate-300 px-3 py-2" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Contact email</span>
          <input name="contactEmail" type="email" required className="w-full border border-slate-300 px-3 py-2" />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Problem 1 answer</span>
          <textarea name="answer" required rows={6} className="w-full border border-slate-300 px-3 py-2" />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="bg-black px-5 py-3 text-xs font-mono uppercase tracking-wider text-white disabled:opacity-50"
        >
          {pending ? 'Checking…' : 'Run submission dry run'}
        </button>
      </form>
      {status && <p className="mt-4 text-sm text-black" role="status">{status}</p>}
      {error && <p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
    </div>
  );
};

export default SubmitResponse;

async function createPrompt(e: Event) {
  e.preventDefault();
  const name = (document.getElementById('name') as HTMLInputElement).value;
  const text = (document.getElementById('text') as HTMLTextAreaElement).value;

  const res = await fetch('/api/prompts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, text, createdBy: 'web' }),
  });
  const out = document.getElementById('output')!;
  try {
    const body = await res.json();
    out.textContent = JSON.stringify(body, null, 2);
  } catch (err) {
    out.textContent = 'Fetch or JSON error: ' + String(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('createForm')!;
  form.addEventListener('submit', createPrompt);
});

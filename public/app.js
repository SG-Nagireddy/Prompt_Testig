async function createPrompt(e) {
  e.preventDefault();
  var name = document.getElementById('name').value;
  var text = document.getElementById('text').value;
  var out = document.getElementById('output');
  try {
    var res = await fetch('/api/prompts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name, text: text, createdBy: 'web' })
    });
    try {
      var body = await res.json();
      out.textContent = JSON.stringify(body, null, 2);
    } catch (err) {
      out.textContent = 'Fetch or JSON error: ' + String(err);
    }
  } catch (err) {
    out.textContent = 'Fetch failed: ' + String(err);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('createForm');
  if (form) form.addEventListener('submit', createPrompt);
});

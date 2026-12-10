import { onPageLoad } from '../utils/page-lifecycle';

onPageLoad(signal => {
  document.querySelectorAll<HTMLElement>('[data-python-editor]').forEach(editor => {
    const source = editor.querySelector<HTMLTextAreaElement>('[data-python-source]');
    const input = editor.querySelector<HTMLTextAreaElement>('[data-python-input]');
    const run = editor.querySelector<HTMLButtonElement>('[data-python-run]');
    const stop = editor.querySelector<HTMLButtonElement>('[data-python-stop]');
    const status = editor.querySelector<HTMLElement>('[data-python-status]');
    const output = editor.querySelector<HTMLElement>('[data-python-output]');
    const outputWrap = editor.querySelector<HTMLElement>('[data-python-output-wrap]');
    if (!source || !input || !run || !stop || !status || !output || !outputWrap) return;
    const draftKey = `openlearning:python-draft:${editor.dataset.lessonId ?? ''}`;
    try { source.value = sessionStorage.getItem(draftKey) ?? ''; } catch { /* Storage is optional. */ }
    source.addEventListener('input', () => { try { sessionStorage.setItem(draftKey, source.value); } catch { /* Storage is optional. */ } }, { signal });
    source.addEventListener('keydown', event => {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey) && !event.isComposing) {
        event.preventDefault();
        if (!run.disabled) run.click();
        return;
      }
      if (event.key !== 'Enter' || event.isComposing || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
      const before = source.value.slice(0, source.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^\s*/)?.[0] ?? '';
      const nextIndent = indent + (line.trimEnd().endsWith(':') ? '    ' : '');
      event.preventDefault();
      source.setRangeText('\n' + nextIndent, source.selectionStart, source.selectionEnd, 'end');
      source.dispatchEvent(new Event('input', { bubbles: true }));
    }, { signal });
    let worker: Worker | undefined;
    let timer: number | undefined;
    const finish = (message: string) => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
      worker?.terminate(); worker = undefined;
      run.disabled = false; stop.hidden = true; status.textContent = message;
      if (!output.textContent && message !== 'Finished.') output.textContent = message;
    };
    const setTimeoutFor = (ms: number, message: string) => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => finish(message), ms);
    };
    run.addEventListener('click', () => {
      if (!source.value.trim()) { status.textContent = 'Write some Python code first.'; source.focus(); return; }
      output.textContent = ''; outputWrap.hidden = false;
      try { worker = new Worker(new URL('../workers/python-worker.ts', import.meta.url), { type: 'module' }); }
      catch { finish('Could not start the Python editor in this browser.'); return; }
      run.disabled = true; stop.hidden = false;
      status.textContent = 'Loading Python…';
      setTimeoutFor(60000, 'Python could not load. Check your connection and try again.');
      worker.onmessage = ({ data }: MessageEvent<{ type: string; text?: string }>) => {
        if (data.type === 'ready') { status.textContent = 'Running…'; setTimeoutFor(10000, 'Stopped after 10 seconds. Check for a long or infinite loop.'); }
        else if (data.type === 'output') output.textContent += data.text ?? '';
        else if (data.type === 'done') { if (!output.textContent) output.textContent = 'No output.'; finish('Finished.'); }
        else if (data.type === 'error') { output.textContent += data.text ?? 'An error occurred.'; finish('Could not complete the run.'); }
      };
      worker.onerror = () => finish('Python could not load. Check your connection and try again.');
      worker.postMessage({ code: source.value, input: input.value });
    }, { signal });
    stop.addEventListener('click', () => finish('Stopped.'), { signal });
    signal.addEventListener('abort', () => { if (timer !== undefined) window.clearTimeout(timer); worker?.terminate(); }, { once: true });
  });
});

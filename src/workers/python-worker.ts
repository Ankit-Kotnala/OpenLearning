import { bookOutputMatches } from '../utils/python-practice-check.mjs';

// A fresh worker is used for each run, so state and files cannot leak between runs.
type Runtime = {
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
  setStdin(options: { stdin: () => string | undefined }): void;
  runPythonAsync(code: string): Promise<unknown>;
};
const scope = self as unknown as { postMessage: (message: unknown) => void; onmessage: ((event: MessageEvent<{ code: string; input: string; check?: string }>) => void) | null };
const runtimeUrl = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs';

scope.onmessage = async ({ data }) => {
  try {
    const { loadPyodide } = await import(/* @vite-ignore */ runtimeUrl) as { loadPyodide: () => Promise<Runtime> };
    const python = await loadPyodide();
    scope.postMessage({ type: 'ready' });
    let outputSize = 0;
    let outputText = '';
    const write = (text: string, isStdout: boolean) => {
      if (outputSize >= 20000) return;
      const chunk = text.slice(0, 20000 - outputSize);
      outputSize += chunk.length;
      if (isStdout) outputText += chunk + '\n';
      scope.postMessage({ type: 'output', text: chunk + '\n' });
      if (outputSize >= 20000) scope.postMessage({ type: 'output', text: '\nOutput limit reached.\n' });
    };
    const lines = data.input ? data.input.replace(/\r\n?/g, '\n').split('\n') : [];
    if (lines.length && lines[lines.length - 1] === '') lines.pop();
    python.setStdin({ stdin: () => lines.shift() });
    python.setStdout({ batched: text => write(text, true) });
    python.setStderr({ batched: text => write(text, false) });
    await python.runPythonAsync(data.code);
    let checked = false;
    if (data.check === 'book-output') {
      try {
        const values = await python.runPythonAsync("__import__('json').dumps([v for k, v in globals().items() if not k.startswith('_') and type(v) in (str, int)][:100])");
        checked = typeof values === 'string' && bookOutputMatches(JSON.parse(values), outputText);
      } catch { /* An unavailable check must not change the run result. */ }
    }
    scope.postMessage({ type: 'done', checked });
  } catch (error) {
    scope.postMessage({ type: 'error', text: (error instanceof Error ? error.message : String(error)).slice(0, 20000) });
  }
};

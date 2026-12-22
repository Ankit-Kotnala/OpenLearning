import { fileURLToPath } from 'node:url';

// Production uses an explicitly approved revision; an automatic release must
// never silently fall back to the current private repository head.
export function resolveContentRevision({ eventName, dispatchRevision, approvedRevision }) {
  let revision;
  if (eventName === 'push') revision = approvedRevision;
  else if (eventName === 'workflow_dispatch') revision = dispatchRevision;
  else throw new Error('Only a main push or manual release can deploy production.');
  if (typeof revision !== 'string' || !/^[0-9a-f]{40}$/.test(revision)) {
    throw new Error(eventName === 'push'
      ? 'Set PRIVATE_CONTENT_APPROVED_REVISION to the full lowercase approved content commit SHA.'
      : 'Provide the full lowercase reviewed content commit SHA.');
  }
  return revision;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const revision = resolveContentRevision({
      eventName: process.env.GITHUB_EVENT_NAME,
      dispatchRevision: process.env.DISPATCH_CONTENT_REVISION,
      approvedRevision: process.env.APPROVED_CONTENT_REVISION,
    });
    console.log(`revision=${revision}`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

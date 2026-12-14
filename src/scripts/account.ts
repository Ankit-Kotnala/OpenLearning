import { onPageLoad } from "../utils/page-lifecycle";
import { readSession } from "./auth-state";
import { hasGuestProgress, importGuestProgress, readSyncMeta } from "./progress";
import { beginGitHubSignIn, googleConfigured, googleClientId, readSyncStatus, signInWithGoogle, signOut, takeGitHubAuthNotice } from "./cloud-sync";
import { bindSyncControls } from "./sync-ui";

declare global {
  interface Window {
    google?: {
      accounts: { id: {
        initialize(options: { client_id: string; callback: (result: { credential: string }) => void }): void;
        renderButton(element: HTMLElement, options: Record<string, string | number>): void;
        disableAutoSelect(): void;
      } };
    };
  }
}

let googleLoader: Promise<void> | undefined;

function loadGoogle(): Promise<void> {
  if (window.google?.accounts.id) return Promise.resolve();
  if (!googleLoader) {
    googleLoader = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => { googleLoader = undefined; reject(new Error("Google sign-in could not load")); };
      document.head.append(script);
    });
  }
  return googleLoader;
}

function setupAccount(root: HTMLElement, signal: AbortSignal) {
  const signedOut = root.querySelector<HTMLElement>("[data-account-signed-out]");
  const signedIn = root.querySelector<HTMLElement>("[data-account-signed-in]");
  const name = root.querySelector<HTMLElement>("[data-account-name]");
  const message = root.querySelector<HTMLElement>("[data-account-message]");
  const button = root.querySelector<HTMLElement>("[data-google-button]");
  const googlePlaceholder = root.querySelector<HTMLButtonElement>("[data-google-placeholder]");
  const githubButton = root.querySelector<HTMLButtonElement>("[data-github-signin]");
  const importWrap = root.querySelector<HTMLElement>("[data-account-import-wrap]");
  const reauth = root.querySelector<HTMLButtonElement>("[data-account-reauth]");
  const title = root.querySelector<HTMLElement>("[data-account-dialog-title]");
  const tagline = root.querySelector<HTMLElement>("[data-account-tagline]");
  const taglines = [
    "Learn deeply. Help the next person.",
    "Build skills. Share what you learn.",
    "Make hard ideas easier to understand.",
    "Learn openly. Make room for others.",
  ];
  let taglineIndex = 0;
  let taglineInterval: number | undefined;
  let taglineSwap: number | undefined;
  let accountIsOpen = !root.hasAttribute("data-account-lazy");
  let tokenFlow = false;
  let githubSignInPending = false;
  let githubPendingTimer: number | undefined;
  let googleInitialization: Promise<void> | undefined;
  let googleButtonPromise: Promise<void> | undefined;
  bindSyncControls(root, signal);

  const stopTagline = () => {
    if (taglineInterval !== undefined) window.clearInterval(taglineInterval);
    if (taglineSwap !== undefined) window.clearTimeout(taglineSwap);
    taglineInterval = undefined;
    taglineSwap = undefined;
    tagline?.classList.remove("is-changing");
  };
  const startTagline = () => {
    if (!tagline || taglineInterval !== undefined || !accountIsOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    taglineInterval = window.setInterval(() => {
      tagline.classList.add("is-changing");
      taglineSwap = window.setTimeout(() => {
        taglineIndex = (taglineIndex + 1) % taglines.length;
        tagline.textContent = taglines[taglineIndex];
        tagline.classList.remove("is-changing");
        taglineSwap = undefined;
      }, 180);
    }, 4200);
  };

  const render = () => {
    const session = readSession();
    if (signedOut) signedOut.hidden = Boolean(session) && !tokenFlow;
    if (signedIn) signedIn.hidden = !session || tokenFlow;
    if (name) name.textContent = session?.user.name || session?.user.email || "your account";
    if (title && !tokenFlow) title.textContent = session ? "Your account" : "Sign in to OpenLearning";
    if (githubButton) githubButton.disabled = githubSignInPending;
    if (importWrap) importWrap.hidden = !session || !hasGuestProgress();
    if (reauth) reauth.hidden = !session || readSyncStatus() !== "expired";
    if (signedOut?.hidden || !accountIsOpen) stopTagline();
    else startTagline();
  };

  const setGitHubPending = (pending: boolean) => {
    githubSignInPending = pending;
    if (githubPendingTimer !== undefined) {
      window.clearTimeout(githubPendingTimer);
      githubPendingTimer = undefined;
    }
    if (pending) {
      githubPendingTimer = window.setTimeout(() => {
        githubPendingTimer = undefined;
        githubSignInPending = false;
        if (message?.textContent === "Connecting to GitHub…") {
          message.textContent = "GitHub sign-in didn’t start. Please try again.";
        }
        render();
      }, 15000);
    }
    render();
  };

  root.querySelector<HTMLButtonElement>("[data-account-import]")?.addEventListener("click", () => {
    importGuestProgress();
    if (importWrap) importWrap.hidden = true;
  });
  root.querySelector<HTMLButtonElement>("[data-account-signout]")?.addEventListener("click", () => {
    const session = readSession();
    if (session && readSyncMeta(session.user.id).dirty && !window.confirm("Some account progress is not synced. Sign out anyway? It will stay on this device.")) return;
    window.google?.accounts.id.disableAutoSelect();
    signOut();
  });
  reauth?.addEventListener("click", () => {
    signOut();
    if (message) message.textContent = "Sign in again to continue syncing your progress.";
  });
  githubButton?.addEventListener("click", () => {
    if (githubSignInPending || !githubButton) return;
    setGitHubPending(true);
    if (message) message.textContent = "Connecting to GitHub…";
    try {
      beginGitHubSignIn();
    } catch {
      setGitHubPending(false);
      if (message) message.textContent = "GitHub sign-in is unavailable. Please try again later.";
    }
  }, { signal });
  googlePlaceholder?.addEventListener("click", () => {
    if (!googleConfigured) {
      if (message) message.textContent = "Google sign-in is not configured for this site.";
      return;
    }
    if (message) message.textContent = "Preparing Google sign-in…";
    void renderGoogleButton().then(() => {
      if (!signal.aborted && message) message.textContent = "Google sign-in is ready. Select the Google button to continue.";
    }).catch(() => {
      if (!signal.aborted && message) message.textContent = "Google sign-in could not load. Check your connection and try again.";
    });
  }, { signal });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    setGitHubPending(false);
    if (message?.textContent === "Connecting to GitHub…") message.textContent = "";
  }, { signal });
  signal.addEventListener("abort", () => {
    if (githubPendingTimer !== undefined) window.clearTimeout(githubPendingTimer);
  }, { once: true });
  window.addEventListener("openlearning:session-change", render, { signal });
  window.addEventListener("openlearning:sync-change", render, { signal });
  root.addEventListener("openlearning:email-action", () => { tokenFlow = true; render(); }, { signal });
  root.addEventListener("openlearning:email-action-clear", () => { tokenFlow = false; render(); }, { signal });
  render();
  const githubNotice = takeGitHubAuthNotice();
  if (githubNotice && message) message.textContent = githubNotice;

  const prepareGoogle = () => {
    if (!googleInitialization) {
      googleInitialization = (async () => {
        await loadGoogle();
        if (signal.aborted || !window.google?.accounts.id) throw new Error("Google sign-in did not load.");
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: ({ credential }) => {
            if (signal.aborted || !credential) return;
            if (message) message.textContent = "Signing you in…";
            void signInWithGoogle(credential).then(() => {
              if (!signal.aborted && message) message.textContent = "";
            }).catch(() => {
              if (!signal.aborted && message) message.textContent = "Couldn’t sign in right now. Please try again.";
            });
          },
        });
      })().catch((error) => {
        googleInitialization = undefined;
        throw error;
      });
    }
    return googleInitialization;
  };

  function renderGoogleButton(): Promise<void> {
    if (!button) return Promise.reject(new Error("Google sign-in is unavailable."));
    if (!googleButtonPromise) {
      googleButtonPromise = prepareGoogle().then(() => {
        if (signal.aborted || !window.google?.accounts.id) return;
        button.replaceChildren();
        try {
          window.google.accounts.id.renderButton(button, {
            type: "icon",
            theme: "outline",
            size: "large",
            shape: "square",
          });
        } catch (error) {
          if (googlePlaceholder) button.replaceChildren(googlePlaceholder);
          throw error;
        }
      }).catch((error) => {
        googleButtonPromise = undefined;
        throw error;
      });
    }
    return googleButtonPromise;
  }

  const prewarmProviders = () => {
    if (googleConfigured) void prepareGoogle().catch(() => {});
  };
  const mountProviders = () => {
    if (!button) return;
    if (!googleConfigured) {
      if (googlePlaceholder) {
        googlePlaceholder.disabled = true;
        googlePlaceholder.setAttribute("aria-label", "Google sign-in is not configured");
        googlePlaceholder.title = "Google sign-in is not configured";
      }
      return;
    }
    void renderGoogleButton().catch(() => { /* Keep the local logo visible if Google cannot load. */ });
  };

  if (root.hasAttribute("data-account-lazy")) {
    root.addEventListener("openlearning:account-prewarm", prewarmProviders, { signal });
    root.addEventListener("openlearning:account-open", () => {
      accountIsOpen = true;
      render();
      mountProviders();
    }, { signal });
    root.addEventListener("openlearning:account-close", () => {
      accountIsOpen = false;
      stopTagline();
    }, { signal });
  } else mountProviders();

  signal.addEventListener("abort", stopTagline, { once: true });
}

onPageLoad((signal) => {
  document.querySelectorAll<HTMLElement>("[data-account]").forEach((root) => setupAccount(root, signal));
});

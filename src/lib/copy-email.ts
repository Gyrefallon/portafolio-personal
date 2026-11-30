export function initCopyEmail(
  root: ParentNode,
  { copied, copyFailed }: { copied: string; copyFailed: string }
): void {
  const button = root.querySelector<HTMLButtonElement>('[data-copy-email]');
  const status = root.querySelector<HTMLElement>('[data-copy-status]');
  const email = button?.getAttribute('data-copy-email');
  if (!button || !status || !email) return;

  const idleLabel = button.textContent;
  const idleStatus = status.textContent;
  let resetTimer: ReturnType<typeof setTimeout> | undefined;
  let copying = false;

  button.addEventListener('click', async () => {
    if (copying) return;
    copying = true;
    let wasCopied = false;
    try {
      const clipboard = navigator.clipboard;
      if (clipboard) {
        await clipboard.writeText(email);
        wasCopied = true;
      }
    } catch {
      // Denied clipboard access also needs the manual-copy instructions.
    } finally {
      copying = false;
    }

    button.textContent = wasCopied ? copied : idleLabel;
    status.textContent = wasCopied ? copied : copyFailed;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      button.textContent = idleLabel;
      status.textContent = idleStatus;
    }, 2500);
  });
  button.hidden = false;
}

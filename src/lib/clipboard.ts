export function copyToClipboard(value: string): Promise<boolean> {
  if (typeof document === "undefined") {
    return Promise.resolve(false);
  }

  let execCopied = false;
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  area.style.pointerEvents = "none";
  document.body.appendChild(area);
  area.focus({ preventScroll: true });
  area.select();

  try {
    execCopied = document.execCommand("copy");
  } catch {
    execCopied = false;
  } finally {
    document.body.removeChild(area);
  }

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    return navigator.clipboard
      .writeText(value)
      .then(() => true)
      .catch(() => execCopied);
  }

  return Promise.resolve(execCopied);
}

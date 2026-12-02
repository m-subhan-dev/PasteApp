export async function sharePaste(paste) {
  if (!paste) return false;

  const id = paste._id || paste.id;
  if (!id) return false;

  const shareUrl = `${window.location.origin}/?pasteID=${id}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: paste.title || "Shared Paste",
        url: shareUrl,
      });
      return true;
    } catch (err) {
      if (err?.name === "AbortError") return false;
    }
  }

  try {
    await navigator.clipboard.writeText(shareUrl);
    return true;
  } catch {
    const input = document.createElement("input");
    input.value = shareUrl;
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(input);
    return copied;
  }
}
/** Where a Vibe Feed publish attempt stopped; decides the message and what the logs say. */
export type PublishStage = "moderation" | "upload" | "save";

/** A post is ready to send when it has text or an attached photo or video; either one is enough. */
export function canSubmitPost(text: string, hasMedia: boolean) {
  return text.trim().length > 0 || hasMedia;
}

/**
 * What the media columns hold for uploaded files: a durable bucket/path marker, never an expiring link.
 * Readers sign a fresh link from media_bucket + media_path every time.
 */
export function mediaMarker(bucket: string, path: string) {
  return `storage:${bucket}/${path}`;
}

/** A plain-language reason for a failed publish; the post stays in the composer so it can be retried. */
export function publishErrorMessage(stage: PublishStage, error?: unknown) {
  const detail = error instanceof Error ? error.message : "";
  if (stage === "moderation") return "The safety check didn't respond, so nothing was posted. Your post is still here — tap Retry.";
  if (stage === "upload") {
    if (/network|timeout/i.test(detail)) return "The upload was interrupted by the connection. Your post is still here — tap Retry.";
    if (/^(Only|Images|Videos|That) /.test(detail)) return detail;
    return "Your photo or video couldn't be uploaded. Your post is still here — tap Retry.";
  }
  return "Your post couldn't be saved. It is still here — tap Retry.";
}

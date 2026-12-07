export interface OpenChatDetail {
  prompt?: string;
}

export const OPEN_CHAT_EVENT = "greedy:open-chat";

export function openJumpChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenChatDetail>(OPEN_CHAT_EVENT, {
      detail: { prompt },
    })
  );
}

import { describe, expect, it } from "vitest";

import { CHAT_MAX_CHARS, CHAT_MAX_MESSAGES, chatRequestSchema } from "@/lib/validation";

const msg = (content: string, role: "user" | "assistant" = "user") => ({ role, content });

describe("chatRequestSchema", () => {
  it("aceita uma conversa normal", () => {
    const resultado = chatRequestSchema.safeParse({
      messages: [msg("Tenho R$ 1.000 para aportar"), msg("Sugiro...", "assistant")],
    });
    expect(resultado.success).toBe(true);
  });

  it("recusa conversa vazia e mensagem em branco", () => {
    expect(chatRequestSchema.safeParse({ messages: [] }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ messages: [msg("   ")] }).success).toBe(false);
  });

  it("recusa mensagens longas demais", () => {
    const longa = "a".repeat(CHAT_MAX_CHARS + 1);
    expect(chatRequestSchema.safeParse({ messages: [msg(longa)] }).success).toBe(false);
  });

  it("recusa conversas com mensagens demais", () => {
    const muitas = Array.from({ length: CHAT_MAX_MESSAGES + 1 }, () => msg("oi"));
    expect(chatRequestSchema.safeParse({ messages: muitas }).success).toBe(false);
  });

  it("recusa papéis inventados", () => {
    expect(chatRequestSchema.safeParse({ messages: [{ role: "system", content: "x" }] }).success).toBe(false);
  });
});

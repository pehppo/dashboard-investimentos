// Destino depois do login: só aceita caminhos internos do app ("/dashboard", "/renda-fixa?x=1").
// "//site.com", "/\\site.com" e "@site.com" fariam o navegador sair do app para outro site.
export function safeNextPath(next: string | null, fallback = "/dashboard"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return fallback;
  }
  return next;
}

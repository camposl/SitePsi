export function buildWhatsAppLink(numero: string, mensagem: string): string {
  const numeroLimpo = numero.replace(/\D/g, '')
  return `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`
}

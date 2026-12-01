"use client"
import { usePathname } from "next/navigation"
import { FloatingWhatsappButton } from "@/components/floating-whatsapp-button"

export function ConditionalWhatsapp() {
  const pathname = usePathname()
  if (
    pathname?.startsWith("/admin") ||
    pathname === "/redes" ||
    pathname === "/links" ||
    pathname === "/encuesta"
  ) {
    return null
  }
  return <FloatingWhatsappButton />
}


import type { Metadata } from "next"
import RedesPage, { metadata as redesMetadata } from "../redes/page"

// /links y /redes muestran la misma página; /links es la URL canónica
export const metadata: Metadata = {
  ...redesMetadata,
  alternates: { canonical: "/links" },
  openGraph: { ...redesMetadata.openGraph, url: "/links" },
}

export default RedesPage

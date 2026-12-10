import pettaSite from "../assets/portfolio/petta-site.webp"
import uduSite from "../assets/portfolio/udu-kolaborasi.webp"
import wutagetSite from "../assets/portfolio/wutaget.webp"
import reylandSite from "../assets/portfolio/reyland.webp"

/**
 * Websites and software shown in the "Hasil kerja" section of the home page.
 * To add a project: put a 1502x803 screenshot (WebP) in src/assets/portfolio/,
 * import it above, and add one entry below. The first entry is shown first.
 */
export type PortfolioProject = {
  name: string
  kind: string
  domain: string
  url: string
  image: string
}

export const PORTFOLIO: PortfolioProject[] = [
  { name: "PETTA Desain", kind: "Website studio arsitektur · Kendari", domain: "pettadesain.id", url: "https://pettadesain.id", image: pettaSite },
  { name: "Udu Kolaborasi Global", kind: "Website yayasan · Wakatobi", domain: "udukolaborasi.or.id", url: "https://udukolaborasi.or.id", image: uduSite },
  { name: "WUTA GET.", kind: "Platform tiket acara dengan bayar QRIS", domain: "wutaget.store", url: "https://wutaget.store", image: wutagetSite },
  { name: "Software ReyLand", kind: "Aplikasi Dynamic Island untuk Windows", domain: "techreyy.github.io/ReyLand", url: "https://techreyy.github.io/ReyLand/", image: reylandSite },
]

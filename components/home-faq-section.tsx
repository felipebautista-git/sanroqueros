import { FaqSection } from "@/components/faq-section"
import { HOME_FAQS } from "@/lib/seo"

export function HomeFaqSection() {
  return <FaqSection faqs={HOME_FAQS} />
}

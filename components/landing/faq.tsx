import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SectionHeading } from '@/components/landing/section-heading'
import { Reveal } from '@/components/motion/reveal'

const faqs = [
  {
    value: 'account',
    question: 'Do I need an account to shorten links?',
    answer:
      'Yes. Creating an account lets you keep all of your links in one private dashboard and manage them later.',
  },
  {
    value: 'custom-slug',
    question: 'Can I choose my own short link?',
    answer:
      'Yes. You can pick a custom slug when you create a link, as long as it is not already taken.',
  },
  {
    value: 'edit-delete',
    question: 'Can I edit or delete a link later?',
    answer:
      'Yes. You can update where a link points or delete it at any time from your dashboard.',
  },
  {
    value: 'redirect',
    question: 'What happens when someone opens my short link?',
    answer:
      'They are redirected straight to your original URL. Visitors do not need an account.',
  },
  {
    value: 'privacy',
    question: 'Who can see the links I create?',
    answer:
      'Only you can see and manage your links in the dashboard. Anyone with a short link can open it.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto grid w-full max-w-6xl scroll-mt-20 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[2fr_3fr]"
    >
      <SectionHeading
        id="faq-heading"
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Answers to common questions about Shortly."
      />
      <Reveal delay={120}>
        <Accordion>
        {faqs.map((faq) => (
          <AccordionItem key={faq.value} value={faq.value}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
        </Accordion>
      </Reveal>
    </section>
  )
}

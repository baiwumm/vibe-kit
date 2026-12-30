import type { BudgetId, NeedId } from './lib/forms'

/**
 * Every word, sample, voice, package, quote, option and error message on the page.
 * Components read from here only, so the whole site can be re-worded or re-branded
 * by editing this file.
 *
 * Markup used inside display strings:
 *   *word*  draws a highlighter stroke behind the word (paper / card backgrounds)
 *   _word_  colours the word with the marker accent (ink band only)
 *   \n      forces a line break inside a display headline
 */

export type CategoryId = 'websites' | 'product-pages' | 'email' | 'taglines' | 'long-form'

export type FilterId = 'all' | CategoryId

export type VoiceId = 'warm' | 'dry' | 'blunt' | 'bright' | 'poised' | 'plain'

export type NavLink = {
  label: string
  href: string
}

export type Sample = {
  id: string
  category: CategoryId
  brief: string
  before: string
  after: string
  results: readonly string[]
}

export type Category = {
  id: CategoryId
  label: string
}

export type Voice = {
  id: VoiceId
  label: string
  note: string
}

export type Sentence = {
  id: string
  pickerLabel: string
  base: string
  lines: Record<VoiceId, string>
}

export type Package = {
  id: string
  number: string
  name: string
  price: string
  priceUnit?: string
  turnaround: string
  items: readonly string[]
  featured?: boolean
}

export type Quote = {
  quote: string
  by: string
}

export type Option<T extends string> = {
  id: T
  label: string
}

export const content = {
  brand: {
    first: 'Tessa',
    last: 'Marlow',
    full: 'Tessa Marlow',
  },
  city: 'Bristol',
  specialty: 'websites, product pages and email',
  skipLink: 'Skip to the writing',

  nav: {
    label: 'Main navigation',
    links: [
      { label: 'Work', href: '#work' },
      { label: 'Voice lab', href: '#voice-lab' },
      { label: 'Services', href: '#services' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: { label: 'Start a project', href: '#contact' },
    menu: {
      open: 'Open menu',
      close: 'Close menu',
      label: 'Site menu',
      eyebrow: 'MENU',
      home: 'Tessa Marlow — back to top',
    },
  },

  hero: {
    eyebrow: 'FREELANCE COPYWRITER · BRISTOL',
    headline: 'I write *less.*\nYou sell\n*more.*',
    body: "I'm Tessa Marlow. I write websites, product pages and email for small brands that would rather be understood than admired.",
    primaryCta: { label: 'See the before and after', href: '#work' },
    secondaryCta: { label: 'Try the voice lab', href: '#voice-lab' },
    deck: {
      kicker: 'HOME PAGE HERO · DRAFT 4',
      status: 'SHIPPED',
      beforeLabel: 'Before',
      before: 'Take control of your finances with our all-in-one budgeting solution.',
      afterLabel: 'After',
      after: 'Your money, finally *on speaking terms.*',
      note: '−4 words. +1 reason to care.',
      result: '+28% free trials (sample)',
    },
  },

  clients: {
    label: 'SELECTED CLIENTS',
    names: ['Pennywick', 'Taskpost', 'Fern & Fold', 'Pebble Lane Coffee', 'Wren & Wheel', 'Tanner & Tread'],
  },

  samples: {
    kicker: '01 · WRITING SAMPLES',
    title: 'One brief, *two versions.*',
    intro:
      'Every sample started as a real brief. The first line is what most brands settle for. The second is the one we ran.',
    filterLabel: 'Filter samples by type',
    filterAll: 'All',
    categories: [
      { id: 'websites', label: 'Websites' },
      { id: 'product-pages', label: 'Product pages' },
      { id: 'email', label: 'Email' },
      { id: 'taglines', label: 'Taglines' },
      { id: 'long-form', label: 'Long-form' },
    ] satisfies readonly Category[],
    labels: {
      brief: 'BRIEF',
      before: 'Before',
      after: 'After',
      results: 'Sample numbers',
    },
    items: [
      {
        id: 'pennywick-home',
        category: 'websites',
        brief: 'Home page headline for Pennywick, a budgeting app for freelancers',
        before: 'Take control of your finances with our all-in-one budgeting solution.',
        after: 'Your money, finally *on speaking terms.*',
        results: ['+28% free trials (sample)', '−14% bounce (sample)'],
      },
      {
        id: 'taskpost-pricing',
        category: 'websites',
        brief: 'Pricing page intro for Taskpost, a project tracker for small studios',
        before: 'Flexible plans for teams of every size and budget.',
        after: 'One price. Every feature. Invite the *whole studio.*',
        results: ['+11% plan upgrades (sample)', '−18% pricing questions (sample)'],
      },
      {
        id: 'fern-fold-weekender',
        category: 'product-pages',
        brief: 'Product page for the Weekender bag by Fern & Fold',
        before: 'The perfect blend of style and functionality for the modern traveller.',
        after: 'Two days of clothes. One bag. *No luggage queue.*',
        results: ['+16% add to cart (sample)', '−11% returns (sample)'],
      },
      {
        id: 'pebble-lane-winback',
        category: 'email',
        brief: 'Win-back email for Pebble Lane Coffee subscriptions',
        before: 'We noticed you cancelled! Come back now and receive 25% off your next delivery!',
        after: "The *kettle's still on.* Here's 25% off your next bag.",
        results: ['38% opened (sample)', '11% resubscribed (sample)'],
      },
      {
        id: 'wren-wheel-tagline',
        category: 'taglines',
        brief: 'Tagline for Wren & Wheel, a cargo-bike courier co-op',
        before: 'Fast. Friendly. Reliable. Professional.',
        after: 'Across town by five. *No van, no drama.*',
        results: ['Painted on 6 cargo boxes (sample)'],
      },
      {
        id: 'tanner-tread-about',
        category: 'long-form',
        brief: 'About page for Tanner & Tread, a family cobbler since 1934',
        before: 'We are a family-owned business committed to excellence and customer satisfaction.',
        after: "Three generations of telling people the truth about their boots. Most are *worth saving.*",
        results: ['Avg. time on page 4:10 (sample)'],
      },
    ] satisfies readonly Sample[],
  },

  voiceLab: {
    kicker: '02 · THE VOICE LAB',
    title: 'One line.\nSix _voices_.',
    intro: "Pick a product, then pick who's talking. The facts stay the same; the handshake changes.",
    lineLabel: 'THE LINE',
    productLabel: 'PRODUCT',
    voiceLabel: 'VOICE',
    noteLabel: 'WHAT THIS VOICE DOES',
    copy: {
      idle: 'Copy this line',
      copied: 'Copied',
      status: 'Copied to your clipboard.',
      failed: 'Clipboard blocked. Select the sentence and copy it by hand.',
    },
    voices: [
      { id: 'warm', label: 'Warm', note: 'Speaks to one reader, at their pace.' },
      { id: 'dry', label: 'Dry', note: 'One quiet joke. Never two.' },
      { id: 'blunt', label: 'Blunt', note: 'Says what happens, then stops.' },
      { id: 'bright', label: 'Bright', note: 'Lifts the mood. Keeps the facts.' },
      { id: 'poised', label: 'Poised', note: 'Slower rhythm. No hard sell.' },
      { id: 'plain', label: 'Plain', note: 'The facts, in the fewest words.' },
    ] satisfies readonly Voice[],
    sentences: [
      {
        id: 'budgeting-app',
        pickerLabel: 'Budgeting app',
        base: 'Our app rounds up your purchases and moves the spare change into a savings pot.',
        lines: {
          warm: 'Every purchase tucks a little something away for you. No fuss, no forms.',
          dry: "It rounds up your purchases and hides the change in a savings pot. You'll barely notice.",
          blunt: "It rounds up your purchases and moves the change to savings. That's it.",
          bright: 'Round up a coffee, round up a train ticket, and watch the little bits add up in savings.',
          poised: 'Each purchase is rounded up. The difference settles, quietly, into your savings.',
          plain: 'The app rounds up your purchases and puts the change into savings.',
        },
      },
      {
        id: 'cargo-courier',
        pickerLabel: 'Cargo courier',
        base: 'Our cargo bikes deliver your parcel across the city on the same day.',
        lines: {
          warm: "Send it with us and we'll pedal it across town today. Carefully, and on time.",
          dry: 'Your parcel crosses town by cargo bike today. We do the pedalling. You take the credit.',
          blunt: 'Your parcel crosses town today. By bike.',
          bright: 'Your parcel gets a same-day bike ride across town. No vans, no waiting.',
          poised: 'Across the city, the same day, by cargo bike. Done quietly.',
          plain: 'Our cargo bikes deliver your parcel across the city today.',
        },
      },
      {
        id: 'coffee-club',
        pickerLabel: 'Coffee club',
        base: 'Our subscription sends a fresh bag of coffee to your door every two weeks.',
        lines: {
          warm: 'A fresh bag of coffee turns up on your doorstep every two weeks. We hope it makes your morning.',
          dry: 'A fresh bag of coffee arrives every two weeks. We roast it. The kettle does the rest.',
          blunt: 'Fresh coffee, at your door, every two weeks.',
          bright: 'A fresh bag of coffee lands on your doorstep every other week. Mornings just got easier.',
          poised: 'Every two weeks, a fresh bag of coffee arrives at your door. No guessing, no queue.',
          plain: 'We send a fresh bag of coffee to your door every two weeks.',
        },
      },
    ] satisfies readonly Sentence[],
  },

  services: {
    kicker: '03 · SERVICES',
    title: 'Pick a lane. Or *all three.*',
    intro: 'Most projects start with one. Plenty end up using all three.',
    packages: [
      {
        id: 'website-copy',
        number: '01',
        name: 'Website copy',
        price: 'from $2,600',
        turnaround: '2 to 3 weeks',
        items: ['Page plan and message hierarchy', 'Every page written, then revised once', 'A handover sheet for your developer'],
      },
      {
        id: 'product-page',
        number: '02',
        name: 'Product page',
        price: 'from $950',
        priceUnit: 'per page',
        turnaround: '1 week',
        items: ['One page, one job', 'Headline, body, FAQ and button labels', 'Two rounds of edits'],
        featured: true,
      },
      {
        id: 'email-sequence',
        number: '03',
        name: 'Email sequence',
        price: 'from $1,300',
        turnaround: '10 days',
        items: ['Up to five emails', 'Subject line options for each', 'Plain-text versions included'],
      },
    ] satisfies readonly Package[],
    footnote: 'Fixed quote before we start. No hourly billing, no surprise invoices.',
  },

  quotes: {
    kicker: '04 · KIND WORDS',
    title: 'In *their* words.',
    items: [
      {
        quote: 'We changed one headline and my sales calls got shorter. That’s the whole review.”',
        by: 'Ruth Okafor, founder, Pennywick',
      },
      {
        quote: 'Half our words are gone. Nobody misses them, least of all the customers.”',
        by: 'Callum Reid, product lead, Taskpost',
      },
      {
        quote: 'I used to dread sending emails. Now I just send them.”',
        by: 'Dee Whitaker, owner, Pebble Lane Coffee',
      },
    ] satisfies readonly Quote[],
  },

  contact: {
    kicker: '05 · SAY HELLO',
    newsletter: {
      title: 'A useful email, *once a month.*',
      body: 'I take one real sentence from a shop, a site or an inbox, rewrite it, and show what changed and why. Nothing to buy at the end of it.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      submit: 'Sign me up',
      errors: {
        required: 'Please add your email address.',
        invalid: "That doesn't look like an email address. Mind checking it?",
      },
      success: "You're on the list. This is a sample form, so nothing was sent or stored.",
    },
    form: {
      title: "Tell me what's *not working.*",
      body: "Rough notes are fine. I'll ask if I need more.",
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      needsLegend: 'What do you need?',
      needs: [
        { id: 'website', label: 'Website' },
        { id: 'product-pages', label: 'Product pages' },
        { id: 'email', label: 'Email' },
        { id: 'not-sure', label: 'Not sure yet' },
      ] satisfies readonly Option<NeedId>[],
      budgetLegend: 'Budget',
      budgetHint: 'optional',
      budget: [
        { id: 'under-2k', label: 'Under $2,000' },
        { id: '2k-5k', label: '$2,000–5,000' },
        { id: '5k-plus', label: '$5,000+' },
        { id: 'not-sure', label: 'Not sure yet' },
      ] satisfies readonly Option<BudgetId>[],
      messageLabel: 'A few lines about the project',
      messagePlaceholder: 'What are you selling, who is it for, and what should the page do?',
      messageHint: '{count} of 20 characters minimum',
      submit: 'Send',
      sampleNote: 'Sample form — nothing leaves this page.',
      errors: {
        name: 'Please add your name.',
        emailRequired: 'Please add your email address.',
        emailInvalid: "That doesn't look like an email address. Mind checking it?",
        needs: "Pick at least one — 'Not sure yet' counts.",
        messageRequired: 'Tell me a little about the project — 20 characters or more.',
        messageTooShort: 'A few more words, please — 20 characters or more.',
      },
      success: 'Thanks, {name}. This is a sample form, so nothing was sent or stored.',
    },
  },

  footer: {
    navLabel: 'Footer navigation',
    tagline: 'Copywriting for websites, product pages and email · Bristol',
    sampleNote: 'Clients, results and quotes on this site are invented sample content.',
  },
} as const
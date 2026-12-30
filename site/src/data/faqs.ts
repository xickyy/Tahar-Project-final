import { business } from './business';

const P = business.phoneDisplay;

export const generalFaqs = [
  { q: 'Do you charge a service call fee?', a: 'No. There are no service call fees. We look at the problem, explain what’s wrong and give you a price before any work begins.' },
  { q: 'Do you offer emergency garage door repair?', a: `Yes. We’re open 24 hours Sunday through Thursday and until 2:00 PM on Friday, and closed on Saturday. Call or text ${P}.` },
  { q: 'Can you come the same day?', a: 'In most cases, yes, subject to availability. Many of our customers have had us at the door within an hour or two of calling.' },
  { q: 'Do I need to make an appointment?', a: `Yes, please call or text ${P} and we’ll give you the next available slot, which is often the same day.` },
  { q: 'How much does garage door repair cost?', a: 'It depends on the repair: springs, openers, cables and panels are all priced differently. Call or text with a description, or better still a photo, and we’ll give you an estimate. Estimates are free.' },
  { q: 'What areas do you serve?', a: 'We’re based in Palmdale and cover the Antelope Valley: Lancaster, Quartz Hill, Littlerock, Lake Los Angeles, Acton, Leona Valley, Rosamond, Mojave and the communities in between. We also take jobs in Santa Clarita.' },
  { q: 'Do you sell new garage doors?', a: 'Yes. We repair, supply and install new garage doors, and we also install doors and openers you’ve bought yourself.' },
  { q: 'Are you licensed and insured?', a: 'Yes, we are licensed and insured.' },
  { q: 'Do you offer any discounts?', a: 'Yes. Seniors and first responders get 10% off, up to $50. Mention it when you call; the offer isn’t applied to prices quoted over the phone.' },
  { q: 'Can I text you a photo of the problem?', a: `Please do. Text a photo or short video to ${P} and we can often diagnose the issue and quote before we arrive.` },
];

// Service pages. Slugs match the URLs of the current live site so existing
// Google rankings and links carry over.

export interface Service {
  slug: string;
  nav: string; // short label
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  image: string; // filename in src/assets/photos
  imageAlt: string;
  image2?: string;
  image2Alt?: string;
  blurb: string; // card text
  intro: string[];
  symptomsTitle: string;
  symptoms: string[];
  points: { title: string; text: string }[];
  repairOrReplace?: string;
  faqs: { q: string; a: string }[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'springs',
    nav: 'Spring Repair',
    title: 'Garage Door Spring Repair & Replacement',
    metaTitle: 'Garage Door Spring Repair in Palmdale & Lancaster',
    metaDescription:
      'Broken garage door spring? Same-day torsion and extension spring replacement in Palmdale, Lancaster and the Antelope Valley. No service call fee. Call (661) 202-8255.',
    image: 'new-torsion-spring-installed.jpg',
    imageAlt: 'New torsion spring installed above a garage door',
    image2: 'technician-installing-torsion-spring.jpg',
    image2Alt: 'Tahar technician installing a torsion spring above a garage door',
    blurb: 'Broken or worn torsion and extension springs replaced, balanced and safety-tested, usually the same day.',
    intro: [
      'If your door won’t lift, looks uneven, or you can see a gap in the spring above it, the spring has broken. It is the most common garage door failure and the one you should not try to fix yourself: springs hold enough tension to cause serious injury.',
      'We size the new springs to your door’s exact weight, install them, set the tension, and test the balance before we leave, so the door lifts easily and your opener isn’t doing work it was never built for.',
    ],
    symptomsTitle: 'Signs of a broken spring',
    symptoms: [
      'A loud bang from the garage',
      'Door won’t open, or opens a few inches and stops',
      'Door feels very heavy by hand',
      'Visible gap in the spring coil',
      'Door hangs crooked or one side lags',
      'Cables are loose or off the drum',
    ],
    points: [
      { title: 'Springs matched to your door', text: 'Every door is a different weight. We measure and pair springs to your door rather than fitting whatever is on the truck, which is what makes a spring last.' },
      { title: 'Both springs, done properly', text: 'On two-spring doors the second spring is usually close behind the first. We’ll tell you honestly whether it makes sense to replace both now or wait.' },
      { title: 'Balance test before we leave', text: 'A balanced door stays put when lifted halfway. We check it, then check cables, drums, bearings and the opener’s force settings.' },
      { title: 'Torsion and extension systems', text: 'We service both: torsion springs mounted above the door and extension springs that run along the tracks, including safety cables.' },
      { title: 'Built for high-desert swings', text: 'Hot afternoons and freezing winter mornings are hard on spring steel. We use springs rated for daily use and lubricate them so they run quietly.' },
    ],
    repairOrReplace:
      'Springs are not repaired, they are replaced. A spring that has snapped or stretched cannot be made safe again. The good news is that it is a quick job: most spring replacements take about an hour.',
    faqs: [
      { q: 'Can I open my garage door with a broken spring?', a: 'It’s best not to. Without the spring the opener is lifting the full weight of the door, which can burn out the motor or snap a cable. If your car is stuck inside, call us and we’ll get it open safely.' },
      { q: 'How long does a spring replacement take?', a: 'Usually about an hour for a standard residential door, including balancing and a safety check.' },
      { q: 'Should I replace both springs at once?', a: 'If your door has two springs installed at the same time, they have done the same number of cycles. Replacing both is often cheaper than a second visit, but we’ll show you the condition of each and let you decide.' },
      { q: 'How much does spring replacement cost?', a: 'It depends on the size and number of springs your door needs. We give you a clear price before any work starts, and there is no service call fee.' },
    ],
    related: ['motors', 'tracks', 'doors'],
  },
  {
    slug: 'motors',
    nav: 'Openers & Motors',
    title: 'Garage Door Opener Repair & Installation',
    metaTitle: 'Garage Door Opener Repair & Installation in Palmdale',
    metaDescription:
      'Opener humming, reversing or not responding? We repair and install LiftMaster, Chamberlain and Genie openers in Palmdale and Lancaster. (661) 202-8255.',
    image: 'liftmaster-garage-door-opener-installed.jpg',
    imageAlt: 'LiftMaster garage door opener installed on a garage ceiling',
    image2: 'technician-installing-garage-door-opener.jpg',
    image2Alt: 'Tahar technician installing a garage door opener',
    blurb: 'Repair and installation of LiftMaster, Chamberlain, Genie and other openers, including quiet belt-drive and smart models.',
    intro: [
      'Whether your opener hums without moving the door, reverses for no reason, or has simply reached the end of its life, we can fix it or replace it. We install and service LiftMaster, Chamberlain, Genie and other major brands.',
      'Every install includes setting travel limits and closing force, aligning the safety sensors, and programming your remotes, keypad and phone app before we leave.',
    ],
    symptomsTitle: 'Common opener problems',
    symptoms: [
      'Remote or keypad not responding',
      'Motor hums but the door doesn’t move',
      'Door reverses when it reaches the floor',
      'Noisy chain or jerky travel',
      'Door opens by itself or only partway',
      'Sensor lights blinking',
    ],
    points: [
      { title: 'Quiet belt-drive options', text: 'Modern belt-drive openers are far quieter than older chain units, which matters when there’s a bedroom above or beside the garage.' },
      { title: 'Smart control', text: 'Open, close and check your door from your phone. We set up myQ and Wi-Fi models and show you how to use them.' },
      { title: 'Battery backup', text: 'Models with a built-in battery keep working during a power cut, so you’re never locked in or out.' },
      { title: 'Safety set correctly', text: 'We test the auto-reverse, set force limits and align the photo-eyes on every job. An opener that closes too hard is a hazard.' },
      { title: 'Honest repair-first advice', text: 'If a gear, capacitor or logic board will get you years more use, we’ll say so. Several of our reviews are from customers we told to wait.' },
    ],
    repairOrReplace:
      'Worn gears, a bad capacitor, a stripped trolley or a failed circuit board can usually be repaired. Replacement makes more sense when the unit is old enough that parts are hard to find, when it lacks safety sensors or rolling-code security, or when a repair would cost close to a new opener.',
    faqs: [
      { q: 'How long does a new opener installation take?', a: 'Most opener installations take one to two hours, including programming remotes and testing the safety features.' },
      { q: 'Which opener brands do you install?', a: 'LiftMaster, Chamberlain and Genie are the ones we fit most often, and we service most other major brands.' },
      { q: 'Can you install an opener I already bought?', a: 'Yes. Tell us the model when you call so we can confirm it suits your door.' },
      { q: 'My remote stopped working. Do I need a new opener?', a: 'Usually not. Try a fresh battery first. If that doesn’t help it may need reprogramming or a new receiver, both of which are small repairs.' },
    ],
    related: ['sensors', 'springs', 'doors'],
  },
  {
    slug: 'tracks',
    nav: 'Tracks & Rollers',
    title: 'Garage Door Track, Roller & Off-Track Repair',
    metaTitle: 'Garage Door Off-Track & Roller Repair in Palmdale',
    metaDescription:
      'Door off its tracks, crooked or grinding? We realign tracks, replace rollers and cables, and reset off-track doors across the Antelope Valley. Call (661) 202-8255.',
    image: 'garage-door-off-track.jpg',
    imageAlt: 'Garage door hanging crooked after coming off its track',
    image2: 'garage-door-track-and-roller.jpg',
    image2Alt: 'Close-up of a garage door track, roller and bracket',
    blurb: 'Off-track doors reset, bent tracks straightened or replaced, worn rollers and frayed cables swapped out.',
    intro: [
      'A door that rubs, pops, hangs crooked or has jumped its track is unsafe to operate. Stop using it and call: forcing an off-track door with the opener usually bends panels and turns a small repair into a big one.',
      'We reset the door, straighten or replace damaged track, swap worn rollers and frayed cables, then square and tune the whole system so it runs smoothly.',
    ],
    symptomsTitle: 'Common track symptoms',
    symptoms: [
      'Door hangs crooked or is stuck at an angle',
      'Rollers have popped out of the track',
      'Scraping, grinding or squealing',
      'Cable loose, frayed or off the drum',
      'Bent or dented track sections',
      'Brackets pulling out of the framing',
    ],
    points: [
      { title: 'Off-track doors made safe', text: 'We secure the door first, then work out why it came off: a broken cable, a worn roller, an impact, or a track that has drifted out of line.' },
      { title: 'Alignment and level', text: 'Even a small twist causes binding. We plumb the vertical tracks, level the horizontals and set the spacing so the rollers travel freely.' },
      { title: 'Roller and hinge replacement', text: 'Worn steel rollers are the main source of noise. Nylon rollers with sealed bearings run much quieter and last longer.' },
      { title: 'Cable replacement', text: 'Frayed lift cables are replaced in pairs and set to equal tension, so the door lifts level.' },
      { title: 'Dust and wind', text: 'Antelope Valley wind drives grit into tracks and roller bearings. We clean the tracks and lubricate the moving parts, never the track itself.' },
    ],
    repairOrReplace:
      'Lightly bent track can often be straightened. Track that is creased, cracked or torn at the fasteners is replaced, because it will not hold alignment. If panels were bent when the door came off, we can often replace individual sections rather than the whole door.',
    faqs: [
      { q: 'My door came off the track. Can I push it back?', a: 'Please don’t. The door is heavy and the cables and springs are still under tension. Leave it where it is, keep people and cars clear, and call us.' },
      { q: 'Why is my garage door so loud?', a: 'Most often worn rollers, dry hinges or loose hardware. A tune-up with new rollers and lubrication makes a big difference.' },
      { q: 'Should I grease the tracks?', a: 'No. Grease in the track collects dirt and makes the rollers slide instead of roll. Lubricate rollers, hinges and springs, and keep the track clean and dry.' },
    ],
    related: ['springs', 'doors', 'motors'],
  },
  {
    slug: 'sensors',
    nav: 'Safety Sensors',
    title: 'Garage Door Safety Sensor Repair & Installation',
    metaTitle: 'Garage Door Sensor Repair & Alignment | Antelope Valley',
    metaDescription:
      'Door won’t close unless you hold the button? Blinking sensor lights? We align, rewire and replace garage door safety sensors in Palmdale and Lancaster. (661) 202-8255.',
    image: 'garage-door-opener-rail-and-sensors.jpg',
    imageAlt: 'Garage door opener and rail above a sectional door with windows',
    blurb: 'Photo-eye alignment, wiring repairs and sensor replacement so your door closes safely and reliably.',
    intro: [
      'If your door only closes while you hold the wall button, or it starts down and reverses with the opener light flashing, the safety sensors are almost always the cause.',
      'We align, clean and rewire photo-eyes, replace failed sensors, and sort out sunlight interference, so the door closes every time and still stops when something is in the way.',
    ],
    symptomsTitle: 'Common sensor issues',
    symptoms: [
      'Have to hold the wall button to close',
      'Flashing or blinking sensor lights',
      'Door reverses at the floor',
      'Works in the morning, fails in afternoon sun',
      'Loose, chewed or damaged wires',
      'Sensor knocked out of position',
    ],
    points: [
      { title: 'Reversal that works', text: 'Correctly aligned photo-eyes stop and reverse the door when the beam is broken. That protects children, pets and cars.' },
      { title: 'Secure mounting', text: 'We set the height, aim the lenses and tighten the brackets so a bump from a trash bin doesn’t knock them out again.' },
      { title: 'Wiring faults found quickly', text: 'Blinking LEDs usually point to alignment or wiring. We trace splices, shorts and reversed polarity and repair them properly.' },
      { title: 'Sunlight interference', text: 'Low desert sun shining straight into the receiver can blind it. We can shield, re-aim or swap the sensor positions to stop false trips.' },
      { title: 'New sensors for older openers', text: 'If your opener predates safety sensors, it is time to upgrade. We’ll explain the options.' },
    ],
    faqs: [
      { q: 'Why does my garage door only close when I hold the button?', a: 'Holding the wall button overrides the safety sensors. It means the opener thinks something is blocking the beam, usually because a sensor is misaligned, dirty or has a wiring fault.' },
      { q: 'What do the blinking sensor lights mean?', a: 'A steady light on both sensors means they can see each other. A blinking or dark light means the beam is interrupted or a wire is loose. Text us a photo and we can often tell you what’s wrong.' },
      { q: 'Can I just disconnect the sensors?', a: 'No. Openers are designed not to close automatically without them, and they are a required safety feature.' },
    ],
    related: ['motors', 'tracks', 'tips'],
  },
  {
    slug: 'doors',
    nav: 'New Garage Doors',
    title: 'New Garage Door Sales & Installation',
    metaTitle: 'New Garage Door Installation in Palmdale & Lancaster',
    metaDescription:
      'New garage doors supplied and installed across the Antelope Valley: insulated steel, carriage-house and modern glass. Free estimates. Call (661) 202-8255.',
    image: 'dark-brown-garage-door-with-windows.jpg',
    imageAlt: 'New dark brown garage door with a row of windows installed by Tahar',
    image2: 'modern-glass-panel-garage-door.jpg',
    image2Alt: 'Modern full-view glass panel garage door',
    blurb: 'New doors supplied and installed, plus single-panel and section replacements, weather seals and trim.',
    intro: [
      'A new garage door changes the look of the whole house and, if it’s insulated, takes the edge off summer heat and winter cold in the garage. We supply and install doors, and we also install doors you’ve already purchased.',
      'We measure the opening, help you choose a style and insulation level that suits your home and budget, remove and haul away the old door, and set up the new one with the correct springs and hardware.',
    ],
    symptomsTitle: 'Popular options',
    symptoms: [
      'Insulated steel in a range of R-values',
      'Carriage-house styles',
      'Modern full-view glass and aluminum',
      'Windows, trims and colors',
      'Single panel or section replacement',
      'Bottom seals and weather stripping',
    ],
    points: [
      { title: 'Insulation that earns its keep', text: 'With summer highs over 100°F, an insulated door makes a real difference to an attached garage and the rooms next to it.' },
      { title: 'Wind matters here', text: 'The Antelope Valley is windy. We’ll talk you through reinforcement struts and door construction that stand up to it.' },
      { title: 'Section replacement', text: 'Backed into the door? If the model is still made, replacing one or two sections costs far less than a whole door.' },
      { title: 'Installed and balanced correctly', text: 'New springs sized to the door, level tracks, and opener settings adjusted to the new door’s weight.' },
      { title: 'Old door removed', text: 'We take the old door away and leave the garage clean.' },
    ],
    repairOrReplace:
      'Replace the door when several panels are damaged, the frame is bent, sections are rusted through, or the model is discontinued and matching panels are unavailable. Otherwise a repair or a section swap is usually the better value, and we’ll tell you so.',
    faqs: [
      { q: 'How long does a garage door installation take?', a: 'Most residential door installations take around four to six hours, including removing the old door.' },
      { q: 'Do you sell new garage doors?', a: 'Yes. We repair, supply and install new garage doors. Call or text for options and pricing.' },
      { q: 'Can you install a door I bought elsewhere?', a: 'Yes, we regularly install doors customers have purchased themselves, and can recommend an opener to match.' },
      { q: 'Can you replace just one damaged panel?', a: 'Often, yes, as long as the manufacturer still makes that model. Send us a photo of the door and the label on the inside edge.' },
    ],
    related: ['motors', 'springs', 'commercial-door-repair-installation'],
  },
  {
    slug: 'roll-up-door-repair-installation',
    nav: 'Roll-Up Doors',
    title: 'Roll-Up Door Repair & Installation',
    metaTitle: 'Roll-Up Door Repair & Installation | Antelope Valley',
    metaDescription:
      'Roll-up door stuck, hard to lift or out of alignment? Repair and installation for garages, storage units and businesses in Palmdale and Lancaster. (661) 202-8255.',
    image: 'commercial-roll-up-door.jpg',
    imageAlt: 'Steel roll-up door partly open on a commercial building',
    blurb: 'Repair and installation of roll-up doors for garages, storage units and commercial spaces.',
    intro: [
      'Roll-up doors on shops, storage units and warehouses take a lot of use, and when one sticks it stops work. We repair and install roll-up doors for both commercial and residential properties.',
      'Many problems can be fixed without replacing the door: a slat straightened or swapped, guides realigned, a spring re-tensioned or replaced.',
    ],
    symptomsTitle: 'Common roll-up door problems',
    symptoms: [
      'Stuck partway during operation',
      'Damaged slats or bent sections',
      'Hard to lift or close by hand',
      'Loud or rough movement',
      'Won’t stay aligned in the guides',
    ],
    points: [
      { title: 'Roll-up door repair', text: 'Diagnosis and repair of doors that jam, drag or drop.' },
      { title: 'Slat and panel repair', text: 'Individual damaged slats replaced where possible instead of the whole curtain.' },
      { title: 'Track and alignment correction', text: 'Guides straightened and re-secured so the curtain runs true.' },
      { title: 'Spring and hardware replacement', text: 'Springs re-tensioned or replaced, with new bearings and fasteners as needed.' },
      { title: 'New roll-up door installation', text: 'Measured, supplied and installed for garages, storage units and commercial openings.' },
    ],
    repairOrReplace:
      'Most roll-up doors can be repaired. Replacement is worth considering when the curtain is badly creased across many slats, the barrel or spring assembly has failed on an older door, or the door no longer secures the opening.',
    faqs: [
      { q: 'Do you work on storage unit doors?', a: 'Yes. We repair and install roll-up doors for storage units as well as shops and warehouses.' },
      { q: 'Can you come the same day?', a: 'Often, yes. Call as early as you can and we’ll give you an honest arrival time.' },
    ],
    related: ['commercial-door-repair-installation', 'springs', 'tracks'],
  },
  {
    slug: 'commercial-door-repair-installation',
    nav: 'Commercial Doors',
    title: 'Commercial Garage Door Repair & Installation',
    metaTitle: 'Commercial Garage Door Repair | Palmdale & Lancaster',
    metaDescription:
      'Commercial door service for businesses and property managers in the Antelope Valley: off-track repair, springs, panels and new installs. Call (661) 202-8255.',
    image: 'technician-servicing-commercial-door.jpg',
    imageAlt: 'Technician on a ladder servicing a commercial sectional door',
    image2: 'steel-roll-up-door-storefront.jpg',
    image2Alt: 'Steel roll-up door on a commercial storefront',
    blurb: 'Service and installation of commercial doors built for heavy use, with minimal downtime for your business.',
    intro: [
      'A door that won’t open or won’t lock costs a business money every hour. We work with business owners and property managers across the Antelope Valley to get commercial doors working again quickly.',
      'We service sectional and roll-up commercial doors: springs, rollers, hinges, panels, tracks and operators.',
    ],
    symptomsTitle: 'Common commercial door problems',
    symptoms: [
      'Door won’t open or close properly',
      'Damaged panels or bent sections',
      'Noisy or rough operation',
      'Broken springs, rollers or hinges',
      'Door off track or uneven',
    ],
    points: [
      { title: 'Commercial door repair', text: 'Fast diagnosis and repair so your loading bay or shopfront is back in use.' },
      { title: 'Off-track door correction', text: 'Doors hit by vehicles or forklifts reset, with damaged track replaced.' },
      { title: 'Panel and section replacement', text: 'Individual sections replaced where the model allows.' },
      { title: 'Hardware and component replacement', text: 'Heavy-duty springs, rollers, hinges and cables rated for high-cycle use.' },
      { title: 'New commercial door installation', text: 'Doors specified for how often you actually open them.' },
    ],
    repairOrReplace:
      'Many commercial door problems are fixed quickly and affordably with new components. We recommend replacement only when the structure of the door is compromised or repeated repairs are costing more than a new door would.',
    faqs: [
      { q: 'Do you work with property managers?', a: 'Yes. We have property managers who call us regularly, and we’re happy to deal directly with tenants to arrange access.' },
      { q: 'Are you licensed and insured?', a: 'Yes, we are licensed and insured.' },
    ],
    related: ['roll-up-door-repair-installation', 'access-gate-repair-installation', 'springs'],
  },
  {
    slug: 'access-gate-repair-installation',
    nav: 'Access Gates',
    title: 'Access Gate Repair & Installation',
    metaTitle: 'Access Gate & Gate Opener Repair | Antelope Valley',
    metaDescription:
      'Driveway and access gate repair and installation for homes, gated properties and businesses in Palmdale, Lancaster and Acton. Call (661) 202-8255.',
    image: 'driveway-access-gate.jpg',
    imageAlt: 'Double swing driveway access gate at a residential property',
    image2: 'access-gate-keypad.jpg',
    image2Alt: 'Keypad entry panel mounted beside an access gate',
    blurb: 'Repair and installation of access gates and gate openers for homes, gated properties and businesses.',
    intro: [
      'A gate that sags, drags or won’t latch is a security problem. We repair and install access gates and gate openers for homeowners, gated properties and commercial sites.',
      'Often the fix is new hinges, rollers or hardware and a proper realignment. If the frame itself is damaged we’ll explain whether repair or replacement is the better option.',
    ],
    symptomsTitle: 'Common access gate problems',
    symptoms: [
      'Gate won’t open or close properly',
      'Sagging or dragging sections',
      'Remote or keypad not responding',
      'Gate motor making noise',
      'Gate moving slowly or unevenly',
      'Gate doesn’t latch',
    ],
    points: [
      { title: 'Access gate repair', text: 'Swing and slide gates that stick, drag or stop partway.' },
      { title: 'Gate hardware replacement', text: 'Hinges, rollers, wheels and latches replaced with parts suited to the gate’s weight.' },
      { title: 'Hinge and alignment correction', text: 'Posts and hinges adjusted so the gate swings freely and meets the latch.' },
      { title: 'Gate opener service', text: 'Operators, remotes and keypads diagnosed and repaired.' },
      { title: 'New gate installation', text: 'Access gates and openers installed for residential and commercial properties.' },
    ],
    repairOrReplace:
      'Most gate problems come down to worn parts or alignment and can be repaired. Replacement is the better choice when the frame is bent or rusted through, or the posts have failed.',
    faqs: [
      { q: 'Do you repair gate openers as well as the gate?', a: 'Yes, we work on both the gate and the opener, including remotes and keypads.' },
      { q: 'Do you serve rural properties?', a: 'Yes. We regularly travel to Acton, Leona Valley, Littlerock and other outlying parts of the Antelope Valley.' },
    ],
    related: ['commercial-door-repair-installation', 'roll-up-door-repair-installation', 'motors'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

// Maintenance guide lives at /services/tips/ (same URL as the live site).
export const tips = [
  { title: 'Look and listen once a month', text: 'Watch the door go up and down. Check for frayed cables, loose hardware, jerky movement or new noises. Catching a problem early is always cheaper.' },
  { title: 'Lubricate the moving parts', text: 'Use a silicone or lithium garage door lubricant on rollers, hinges, springs and bearings. Twice a year is enough, more often if your garage gets a lot of dust.' },
  { title: 'Keep the tracks clean, not greased', text: 'Wipe out the track channels to remove grit. Don’t lubricate the track itself: grease collects dirt and makes rollers slide.' },
  { title: 'Tighten the hardware', text: 'Vibration loosens fasteners over time. Snug up hinge screws and track brackets with a socket wrench. Leave the red-painted spring hardware alone.' },
  { title: 'Test the balance', text: 'Pull the red release cord with the door closed, then lift the door halfway by hand. If it won’t stay put, the springs need adjusting. That’s a job for a professional.' },
  { title: 'Test the auto-reverse', text: 'Place a piece of wood flat on the floor under the door and close it. The door should reverse on contact. Then wave something through the sensor beam while it closes; it should reverse immediately.' },
  { title: 'Check the weather seal', text: 'Replace a cracked or flattened bottom seal and worn side seals to keep out dust, drafts and pests.' },
  { title: 'Clean the sensor lenses', text: 'Wipe the photo-eye lenses with a soft cloth and check that both indicator lights are steady.' },
  { title: 'Replace remote batteries yearly', text: 'A weak battery is the most common reason a remote works only some of the time.' },
  { title: 'Respect the springs', text: 'If you see a gap in a spring, rust, or hear a bang, stop using the door and call. Never loosen or adjust springs or their brackets yourself.' },
];

export const tipsCallPro = [
  'Door won’t stay put or feels heavy',
  'Visible gap in the torsion spring',
  'Cable fraying or off the drum',
  'Door crooked, rubbing or off the track',
  'Opener hums, reverses or stalls',
];

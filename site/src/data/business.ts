// Single source of truth for business details.
// Keep these IDENTICAL to the Google Business Profile — name, address, phone and
// hours that match everywhere are a core local-ranking signal.

export const business = {
  name: 'Tahar Garage Door Services',
  shortName: 'Tahar Garage Doors',
  owner: 'Haim Tahar',
  founded: 2015,
  url: 'https://tahargaragedoorservices.com',
  phoneDisplay: '(661) 202-8255',
  phoneE164: '+16612028255',
  address: {
    street: '2814 Dearborn Ave',
    city: 'Palmdale',
    region: 'CA',
    postalCode: '93551',
    country: 'US',
  },
  geo: { lat: 34.5989272, lng: -118.1815931 },
  // Google Business Profile
  google: {
    placeId: 'ChIJ8TY5ftdZwoARFnMG6kgar6w',
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJ8TY5ftdZwoARFnMG6kgar6w',
    reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJ8TY5ftdZwoARFnMG6kgar6w',
    writeReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ8TY5ftdZwoARFnMG6kgar6w',
    embedUrl:
      'https://www.google.com/maps?q=Tahar+Garage+Door+Services,+2814+Dearborn+Ave,+Palmdale,+CA+93551&output=embed',
    // Shown as text on the site. Update when the profile changes (checked 30 Dec 2026).
    rating: '5.0',
    reviewCount: 94,
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100053771570764',
    instagram: 'https://www.instagram.com/tahar_garage_door_repair_/',
    yelp: 'https://www.yelp.com/biz/tahar-garage-door-services-palmdale-4',
  },
  // Hours as listed on the Google Business Profile.
  hours: [
    { days: 'Sunday – Thursday', label: 'Open 24 hours', schemaDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '00:00', closes: '23:59' },
    { days: 'Friday', label: 'Until 2:00 PM', schemaDays: ['Friday'], opens: '00:00', closes: '14:00' },
    { days: 'Saturday', label: 'Closed', schemaDays: [], opens: '', closes: '' },
  ],
  // California contractor licence number. Leave empty to hide; fill in to show it
  // in the footer (California requires it in contractor advertising).
  licenseNumber: '',
  discounts: [
    { title: 'Senior citizen discount', detail: '10% off, up to $50' },
    { title: 'First responder discount', detail: '10% off, up to $50' },
  ],
  // Where the contact form sends requests. '/' = Netlify Forms (only works once the
  // site is hosted on Netlify). Empty = form shows a "not connected" notice.
  formEndpoint: '/',
  analyticsId: 'G-SHP407BNQ5',
} as const;

export const tel = `tel:${business.phoneE164}`;
export const sms = `sms:${business.phoneE164}`;
export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;
export const yearsInBusiness = new Date().getFullYear() - business.founded;

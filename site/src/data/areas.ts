// Service-area pages. Slugs match the live site's /service-areas/<slug>/ URLs.
// Each page needs genuinely different, locally true content: near-identical
// "city name swapped" pages are treated by Google as doorway pages.

export interface Area {
  slug: string;
  name: string;
  county: 'Los Angeles County' | 'Kern County';
  zips?: string[];
  primary?: boolean; // shown first / featured
  where: string; // one sentence: where it is relative to us
  local: string[]; // paragraphs of locally specific content
  neighborhoods?: string[];
  focus: string[]; // service slugs most relevant here
  nearby: string[];
}

export const areas: Area[] = [
  {
    slug: 'palmdale',
    name: 'Palmdale',
    county: 'Los Angeles County',
    zips: ['93550', '93551', '93552', '93591'],
    primary: true,
    where: 'Palmdale is home. Our base is on Dearborn Ave in west Palmdale, so most Palmdale addresses are minutes away.',
    local: [
      'Because we are based here, Palmdale is where we can usually respond fastest. Several of our Google reviews are from Palmdale customers who had someone at the door within the hour.',
      'A lot of Palmdale housing was built in the late 1980s through the 2000s, which means many original doors, springs and openers are now at or past the end of their working life. We see a steady run of broken torsion springs and tired chain-drive openers in these neighborhoods, and doors that were never insulated to begin with.',
      'West Palmdale and the foothill neighborhoods catch strong afternoon wind. If your door flexes or rattles in the wind, reinforcement struts and fresh weather seals are an inexpensive fix.',
    ],
    neighborhoods: ['West Palmdale', 'East Palmdale', 'Rancho Vista', 'Anaverde', 'Desert View Highlands'],
    focus: ['springs', 'motors', 'doors', 'tracks'],
    nearby: ['lancaster', 'quartz-hill', 'littlerock', 'leona-valley'],
  },
  {
    slug: 'lancaster',
    name: 'Lancaster',
    county: 'Los Angeles County',
    zips: ['93534', '93535', '93536'],
    primary: true,
    where: 'Lancaster is directly north of our Palmdale base, a short drive up the 14 or along 10th Street West.',
    local: [
      'We work in Lancaster every week, from the older neighborhoods near downtown to the newer tracts on the west side.',
      'East Lancaster is more exposed to open desert, and wind-blown sand works its way into tracks and roller bearings. Doors there benefit from sealed nylon rollers and a yearly clean and lubrication. On the west side the more common calls are broken springs and opener replacements in homes built during the 1990s and 2000s.',
      'Lancaster also has plenty of commercial and light-industrial property, and we service roll-up and sectional commercial doors for local businesses and property managers.',
    ],
    neighborhoods: ['West Lancaster', 'East Lancaster', 'Downtown Lancaster'],
    focus: ['springs', 'motors', 'tracks', 'commercial-door-repair-installation'],
    nearby: ['quartz-hill', 'palmdale', 'rosamond', 'roosevelt'],
  },
  {
    slug: 'quartz-hill',
    name: 'Quartz Hill',
    county: 'Los Angeles County',
    zips: ['93536', '93551'],
    primary: true,
    where: 'Quartz Hill sits between west Palmdale and west Lancaster, only a few minutes from our base.',
    local: [
      'Quartz Hill is one of the closest communities to us, so same-day visits are the norm rather than the exception.',
      'Many Quartz Hill homes are on larger lots with detached garages, workshops and RV garages. That means taller and wider doors, heavier springs, and often a second or third door to keep in working order. We size springs to the real weight of the door, which matters most on these oversized doors.',
    ],
    focus: ['springs', 'doors', 'motors', 'tracks'],
    nearby: ['palmdale', 'lancaster', 'leona-valley'],
  },
  {
    slug: 'littlerock',
    name: 'Littlerock',
    county: 'Los Angeles County',
    zips: ['93543'],
    where: 'Littlerock is southeast of Palmdale along Pearblossom Highway.',
    local: [
      'We travel out Pearblossom Highway to Littlerock regularly. There is no extra call-out charge for the drive, and no service call fee.',
      'Properties here tend to be more spread out, with detached garages, barns and workshops. Dust is the main enemy: unpaved drives and open land mean tracks and rollers clog faster than in town. We also repair and install driveway gates for rural properties.',
    ],
    focus: ['tracks', 'springs', 'access-gate-repair-installation', 'motors'],
    nearby: ['sun-village', 'palmdale', 'lake-los-angeles'],
  },
  {
    slug: 'sun-village',
    name: 'Sun Village',
    county: 'Los Angeles County',
    zips: ['93543', '93552'],
    where: 'Sun Village is just east of Palmdale, north of Littlerock.',
    local: [
      'Sun Village is a short drive east from our base, and we can usually get there the same day you call.',
      'Many garages here have older one-piece or early sectional doors. If yours is heavy to lift, has extension springs without safety cables, or an opener with no safety sensors, it is worth having it looked at. We will tell you honestly whether a repair will do or a replacement makes more sense.',
    ],
    focus: ['springs', 'doors', 'sensors', 'motors'],
    nearby: ['littlerock', 'palmdale', 'lake-los-angeles'],
  },
  {
    slug: 'lake-los-angeles',
    name: 'Lake Los Angeles',
    county: 'Los Angeles County',
    zips: ['93535', '93591'],
    where: 'Lake Los Angeles is on the east side of the Antelope Valley, out past 150th Street East.',
    local: [
      'Lake Los Angeles is a longer drive for most garage door companies, and some won’t come out at all. We do, with no service call fee.',
      'It is open desert out here. Wind and sand are hard on rollers, hinges and bottom seals, and direct low sun often interferes with safety sensors. A tune-up with sealed rollers, a new bottom seal and correctly shaded sensors solves most of the recurring problems we see.',
    ],
    focus: ['tracks', 'sensors', 'springs', 'doors'],
    nearby: ['littlerock', 'sun-village', 'lancaster'],
  },
  {
    slug: 'acton',
    name: 'Acton',
    county: 'Los Angeles County',
    zips: ['93510'],
    where: 'Acton is south of Palmdale along the 14 freeway, in the hills between the Antelope Valley and Santa Clarita.',
    local: [
      'We serve Acton and the canyon roads around it. Tell us roughly where you are when you call so we can give you a realistic arrival time.',
      'Acton is horse and ranch country, with large lots, long driveways and outbuildings. Alongside standard garage door work we get calls for oversized doors on barns and workshops, and for driveway access gates and gate openers.',
    ],
    focus: ['access-gate-repair-installation', 'springs', 'doors', 'motors'],
    nearby: ['vincent', 'palmdale', 'santa-clarita'],
  },
  {
    slug: 'leona-valley',
    name: 'Leona Valley',
    county: 'Los Angeles County',
    zips: ['93551'],
    where: 'Leona Valley is west of Palmdale along Elizabeth Lake Road.',
    local: [
      'Leona Valley is a straight run west from our base on Elizabeth Lake Road, so it is one of the easier rural communities for us to reach quickly.',
      'Homes here sit on acreage, often with a detached garage or workshop as well as the main garage. It gets colder than the valley floor in winter, and cold mornings are when tired springs tend to snap. If your door has started to feel heavy, have the springs checked before they fail.',
    ],
    focus: ['springs', 'doors', 'access-gate-repair-installation', 'tracks'],
    nearby: ['elizabeth-lake', 'palmdale', 'quartz-hill'],
  },
  {
    slug: 'elizabeth-lake',
    name: 'Elizabeth Lake',
    county: 'Los Angeles County',
    zips: ['93532'],
    where: 'Elizabeth Lake is in the hills west of Palmdale, beyond Leona Valley on Elizabeth Lake Road.',
    local: [
      'We cover Elizabeth Lake and neighboring Lake Hughes. It is a mountain community, so let us know your location and we will give you an honest time estimate.',
      'Higher elevation means colder winters, occasional snow and more moisture than the valley floor. We see more rust on springs, cables and bottom brackets here, and weather seals that have hardened and cracked. Replacing corroded cables before they fray is far cheaper than dealing with a door that has dropped.',
    ],
    focus: ['springs', 'tracks', 'doors', 'motors'],
    nearby: ['leona-valley', 'palmdale', 'quartz-hill'],
  },
  {
    slug: 'rosamond',
    name: 'Rosamond',
    county: 'Kern County',
    zips: ['93560'],
    where: 'Rosamond is just over the Kern County line, north of Lancaster on the 14.',
    local: [
      'Rosamond is a quick trip up the 14 from Lancaster, and we are there regularly.',
      'Rosamond is one of the windiest spots in the valley. Wind load is the thing to think about here: wide double doors without reinforcement struts flex, crack along the top section and pull at the opener bracket. If you are replacing a door, ask us about wind-rated construction. If you are keeping yours, a strut and proper opener reinforcement bracket are cheap insurance.',
    ],
    focus: ['doors', 'springs', 'tracks', 'motors'],
    nearby: ['lancaster', 'mojave', 'california-city'],
  },
  {
    slug: 'mojave',
    name: 'Mojave',
    county: 'Kern County',
    zips: ['93501'],
    where: 'Mojave is north of Rosamond where the 14 meets Highway 58.',
    local: [
      'We travel to Mojave for residential and commercial work. Call ahead and we will fit you into a northbound run, often the same day.',
      'Mojave has a lot of hangars, shops and industrial units, so roll-up and commercial sectional doors make up much of our work here. Constant wind and blowing sand mean guides and rollers need cleaning and the right lubricant more often than they would elsewhere.',
    ],
    focus: ['roll-up-door-repair-installation', 'commercial-door-repair-installation', 'springs', 'tracks'],
    nearby: ['rosamond', 'california-city', 'lancaster'],
  },
  {
    slug: 'california-city',
    name: 'California City',
    county: 'Kern County',
    zips: ['93505'],
    where: 'California City is northeast of Mojave, the furthest north we regularly travel.',
    local: [
      'California City is at the edge of our service area. We do come out, but it helps to call early in the day so we can plan the trip.',
      'Homes here are spread across a very large area of open desert. Sun, heat and sand take their toll: bottom seals bake hard, sensors get blinded by low sun, and rollers wear early. An insulated door with good seals makes a garage noticeably more usable through the summer.',
    ],
    focus: ['doors', 'sensors', 'springs', 'tracks'],
    nearby: ['mojave', 'rosamond'],
  },
  {
    slug: 'santa-clarita',
    name: 'Santa Clarita',
    county: 'Los Angeles County',
    zips: ['91350', '91351', '91354', '91355', '91321', '91387', '91390'],
    where: 'Santa Clarita is south of the Antelope Valley, down the 14 freeway from Palmdale.',
    local: [
      'Santa Clarita is outside the Antelope Valley, but it is a straightforward drive down the 14 and we take jobs there, most often on the Canyon Country side nearest to us.',
      'Because of the distance, please call or text first so we can confirm availability and timing for your address. Sending a photo or short video of the problem helps: we can often tell you what is wrong and what it will cost before we set off.',
    ],
    neighborhoods: ['Canyon Country', 'Saugus', 'Valencia', 'Newhall'],
    focus: ['springs', 'motors', 'doors', 'tracks'],
    nearby: ['acton', 'vincent', 'palmdale'],
  },
  {
    slug: 'lakeview',
    name: 'Lakeview',
    county: 'Los Angeles County',
    where: 'Lakeview is a small community on the south side of Palmdale.',
    local: [
      'Lakeview is close to our Palmdale base, so we can usually be there quickly and often the same day.',
      'We handle every kind of garage door repair here, from broken springs and off-track doors to new openers and full door replacements.',
    ],
    focus: ['springs', 'motors', 'tracks', 'doors'],
    nearby: ['palmdale', 'vincent', 'acton'],
  },
  {
    slug: 'vincent',
    name: 'Vincent',
    county: 'Los Angeles County',
    where: 'Vincent is a small community south of Palmdale along Sierra Highway, on the way to Acton.',
    local: [
      'We pass through Vincent on the way to Acton and Santa Clarita, so it is easy for us to reach.',
      'Like much of the area between Palmdale and Acton, properties here are a mix of homes on larger lots with detached garages and outbuildings. We service standard and oversized doors, and driveway gates.',
    ],
    focus: ['springs', 'doors', 'access-gate-repair-installation', 'motors'],
    nearby: ['acton', 'palmdale', 'lakeview'],
  },
  {
    slug: 'roosevelt',
    name: 'Roosevelt',
    county: 'Los Angeles County',
    where: 'Roosevelt is a rural community on the east side of Lancaster.',
    local: [
      'We cover Roosevelt and the surrounding farmland east of Lancaster.',
      'It is open, flat and windy, so doors here deal with a lot of blowing dust. Regular cleaning of the tracks, sealed rollers and a good bottom seal keep things running. We also work on larger shop and agricultural doors.',
    ],
    focus: ['tracks', 'springs', 'doors', 'roll-up-door-repair-installation'],
    nearby: ['lancaster', 'lake-los-angeles', 'rosamond'],
  },
  {
    slug: 'alpine',
    name: 'Alpine',
    county: 'Los Angeles County',
    where: 'Alpine is a small community in the Palmdale area.',
    local: [
      'We serve Alpine from our Palmdale base with the same no-service-call-fee policy as everywhere else.',
      'Call or text with your address and a description of the problem and we will let you know how soon we can be there.',
    ],
    focus: ['springs', 'motors', 'tracks', 'doors'],
    nearby: ['palmdale', 'vincent', 'acton'],
  },
  {
    slug: 'boiling-point',
    name: 'Boiling Point',
    county: 'Los Angeles County',
    where: 'Boiling Point is a small community in the hills south of the Antelope Valley.',
    local: [
      'We serve Boiling Point along with nearby Acton and Vincent.',
      'Call or text with your address and a description of the problem and we will give you a realistic arrival time.',
    ],
    focus: ['springs', 'motors', 'tracks', 'access-gate-repair-installation'],
    nearby: ['acton', 'vincent', 'palmdale'],
  },
  {
    slug: 'mission',
    name: 'Mission',
    county: 'Los Angeles County',
    where: 'Mission is a small community in the Antelope Valley area.',
    local: [
      'We serve Mission from our Palmdale base with no service call fee.',
      'Call or text with your address and a description of the problem and we will let you know how soon we can be there.',
    ],
    focus: ['springs', 'motors', 'tracks', 'doors'],
    nearby: ['palmdale', 'lancaster', 'quartz-hill'],
  },
];

export const areaBySlug = (slug: string) => areas.find((a) => a.slug === slug);
export const primaryAreaNames = ['Palmdale', 'Lancaster', 'Quartz Hill', 'Littlerock', 'Acton', 'Lake Los Angeles', 'Rosamond', 'Mojave'];

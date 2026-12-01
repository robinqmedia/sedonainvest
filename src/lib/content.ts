export type Photo = {
  src: string;
  alt: string;
  author: string;
  href: string;
  license: string;
  licenseHref?: string;
};

export type Section = {
  heading: string;
  body: string[];
};

export type Story = {
  slug: string;
  kicker: string;
  title: string;
  lede: string;
  photo: Photo;
  photoNote: string;
  secondary?: { photo: Photo; note: string };
  sections: Section[];
  facts?: { label: string; value: string }[];
  checklistTitle: string;
  checklist: string[];
  source: { label: string; href: string };
  also?: { label: string; href: string }[];
};

export type Guide = Story & {
  category: "buy" | "rental" | "market";
  cardKicker: string;
  excerpt: string;
};

export type Area = Story & {
  num: string;
  cardKicker: string;
  excerpt: string;
};

export const photos = {
  hero: {
    src: "/images/hero.jpg",
    alt: "Red rock formations and the Sedona valley seen from Cathedral Rock",
    author: "Outdoor Craziness",
    href: "https://commons.wikimedia.org/wiki/File:Sedona_from_Cathedral_Rock_-_panoramio.jpg",
    license: "CC BY-SA 3.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  cathedral: {
    src: "/images/cathedral.jpg",
    alt: "Cathedral Rock in Sedona, Arizona",
    author: "G. Lamar",
    href: "https://commons.wikimedia.org/wiki/File:Cathedral_Rock_-_Sedona,_Arizona_(51792694855).jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
  },
  bellRock: {
    src: "/images/bell-rock.jpg",
    alt: "Bell Rock rising above piñon and juniper near Sedona",
    author: "Morgan Sherwood",
    href: "https://commons.wikimedia.org/wiki/File:Sedona,_Bell_Rock.jpg",
    license: "CC BY 2.0",
    licenseHref: "https://creativecommons.org/licenses/by/2.0/",
  },
  bellRockRoad: {
    src: "/images/bell-rock-road.jpg",
    alt: "Bell Rock seen from the Red Rock Scenic Byway",
    author: "U.S. National Archives",
    href: "https://commons.wikimedia.org/wiki/File:Red_Rock_Scenic_Byway_-_Scenic_Bell_Rock_-_NARA_-_7721237.jpg",
    license: "Public domain",
  },
  landscape: {
    src: "/images/landscape.jpg",
    alt: "Red sandstone landscape in Sedona, Arizona",
    author: "Bernard Spragg NZ",
    href: "https://commons.wikimedia.org/wiki/File:Sedona_landscape._Arizona._(51419313414).jpg",
    license: "Public domain",
  },
  oakCreek: {
    src: "/images/oak-creek.jpg",
    alt: "Fall color along Oak Creek near Sedona",
    author: "Ray Redstone",
    href: "https://commons.wikimedia.org/wiki/File:Vibrant_Fall_Colors_Along_Oak_Creek_In_Sedona.jpg",
    license: "CC BY-SA 4.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  airportMesa: {
    src: "/images/airport-mesa.jpg",
    alt: "Panorama of Sedona from the airport mesa, with Bell Rock in the distance",
    author: "Sheng Liu",
    href: "https://commons.wikimedia.org/wiki/File:Vortex_panoramicview_sedona.jpg",
    license: "CC BY-SA 3.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  sunset: {
    src: "/images/cathedral-sunset.jpg",
    alt: "Cathedral Rock at sunset, photographed from Oak Creek",
    author: "Terrydarc",
    href: "https://commons.wikimedia.org/wiki/File:Cathedral_Rock_-_Sedona_AZ-1.jpg",
    license: "CC BY-SA 3.0",
    licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
} satisfies Record<string, Photo>;

export const photoList: Photo[] = Object.values(photos);

export const links = {
  census:
    "https://www.census.gov/quickfacts/fact/table/sedonacityarizona/HSG860223",
  housing:
    "https://www.sedonaaz.gov/your-government/departments-and-programs/community-development/housing",
  rentals:
    "https://www.sedonaaz.gov/your-government/departments/community-development/vacation-rentals",
  visit:
    "https://visitsedona.com/blog/where-to-call-home-in-red-rock-country/",
};

export const stats = [
  {
    value: "$786,800",
    label: "Median owner-occupied home value",
    note: "ACS estimates · 2020–2024",
  },
  {
    value: "9,778",
    label: "City population",
    note: "Estimate · July 2024",
  },
  {
    value: "72.6%",
    label: "Owner-occupied housing rate",
    note: "ACS estimates · 2020–2024",
  },
];

export const nav = [
  { href: "/market", label: "Market" },
  { href: "/neighborhoods", label: "Neighborhoods" },
  { href: "/guides", label: "Investment guides" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
] as const;

export const areas: Area[] = [
  {
    slug: "west-sedona",
    num: "01",
    kicker: "Area guide",
    cardKicker: "01 / Area guide · Regional image",
    title: "West Sedona",
    excerpt: "Everyday amenities and access to red rock country.",
    lede: "West Sedona is the practical side of the city: residential streets, everyday shops, and a short drive to the rocks. It is a starting point for comparison, not a promise about any one house.",
    photo: photos.hero,
    photoNote:
      "Regional view from Cathedral Rock. The photograph illustrates red rock country; it is not a picture of a specific West Sedona street.",
    facts: [
      { label: "Setting", value: "West of the Y, along State Route 89A" },
      { label: "Everyday role", value: "Groceries, services and most residential streets" },
      { label: "Landmarks nearby", value: "Coffee Pot Rock, Soldiers Pass, Airport Mesa" },
      { label: "Public land", value: "National forest along many of the outer edges" },
      { label: "Toward the west", value: "89A continues to Cottonwood, Clarkdale and Jerome" },
      { label: "Watch for", value: "City lots and county lots can sit near each other" },
    ],
    sections: [
      {
        heading: "Where daily life sits",
        body: [
          "Most of the city’s everyday errands happen west of the Y, the junction of State Routes 89A and 179. Groceries, services, the library and long residential streets are concentrated here. Trailheads and open red rock country are still close, which is why so many year-round residents start a search on this side of town.",
          "State Route 89A is the spine. It carries local errands, visitors and the drive west toward Cottonwood. A house one block off the highway and a house up a steeper side street can share a neighborhood name and almost nothing else: noise, parking, sunset light and the walk to a store all change with the block.",
          "Close is a driving word, not a listing word. Road grade, season and the street itself change how a place feels more than the label “West Sedona” does.",
        ],
      },
      {
        heading: "Landmarks around the streets",
        body: [
          "Coffee Pot Rock is the formation people use to orient themselves over the west side. Soldiers Pass, and the neighborhood streets that lead toward it, sit against the rocks and the forest. Airport Mesa rises south of this part of town; the small airport on top is for general aviation, and the mesa is a viewpoint over the valley rather than a commercial terminal.",
          "Dry Creek Road and the streets toward Boynton Canyon leave the flatter grid and climb toward forest and resort land. Those addresses are still often grouped with West Sedona in conversation. They are a different drive, a different relationship to the highway, and often a different set of association rules.",
          "The outer edges meet Coconino National Forest. A backyard view of open land is not the same thing as a right to use, fence or build on it. Ask what is private, what is forest, and who maintains the road that gets you there.",
        ],
      },
      {
        heading: "One name, several kinds of house",
        body: [
          "West Sedona includes older single-family streets, newer subdivisions, condos and townhomes near the commercial strips, and larger lots toward the rocks. A median for the whole city does not describe any of those. Compare a property with recent sales of the same kind of home, on a similar street, not with “Sedona” as a single market.",
          "Some streets feel suburban and walkable to a grocery store. Others are quiet, darker at night, and a drive from the errands. Visit both the Tuesday morning and the Saturday afternoon version of the street before you decide which one you are buying.",
        ],
      },
      {
        heading: "Weather, water and the wash",
        body: [
          "The elevation keeps Sedona cooler than the Phoenix desert and still hot in summer. Winter can bring a freeze and an occasional snow. The summer monsoon is the one buyers underestimate: a dry wash can run hard for an afternoon. Ask where water goes on that lot, whether the house has flooded, and who pays if a shared road washes out.",
          "Water service is not one system for the whole west side. Identify the provider, and whether the home is on sewer or a septic system, before you compare two prices. Insurance belongs in the same conversation. A quote for a generic Sedona address is not a quote for a house against the forest.",
        ],
      },
      {
        heading: "Compare the parcel, not the label",
        body: [
          "West Sedona is a useful map label. It is not a zoning district and it is not a rental permit. The city limits do not follow every street people call west. Two houses a few minutes apart can differ in road maintenance, water service, association rules and whether a city ordinance applies at all.",
          "Sedona also straddles the Yavapai and Coconino county line. Confirm the county, the city or county jurisdiction, legal access, utilities, insurance and any HOA or zoning restriction from the parcel itself. Do not assume that a property permits vacation rentals.",
        ],
      },
    ],
    checklistTitle: "Before you shortlist a street",
    checklist: [
      "Confirm the parcel is inside or outside Sedona city limits, and which county it is in",
      "Drive it on a weekday morning and on a busy weekend afternoon",
      "Ask who maintains the road and where residents park",
      "Identify water, sewer or septic, and the electric provider",
      "Trace how storm water moves across the lot and the street",
      "Read any HOA rules before you plan how the home will be used",
      "Price insurance for that address, especially near forest land",
      "Separate a condo near 89A from a house toward Soldiers Pass or Dry Creek",
    ],
    source: {
      label: "Visit Sedona: where to call home in red rock country",
      href: links.visit,
    },
    also: [
      { label: "City of Sedona", href: "https://www.sedonaaz.gov/" },
      { label: "Yavapai County", href: "https://www.yavapaiaz.gov/" },
      { label: "Coconino County", href: "https://www.coconino.az.gov/" },
    ],
  },
  {
    slug: "uptown-sedona",
    num: "02",
    kicker: "Area guide",
    cardKicker: "02 / Area guide · Regional image",
    title: "Uptown Sedona",
    excerpt: "The city’s visitor-oriented center, north of the Y.",
    lede: "Uptown is the walkable strip people picture first: galleries, shops and dining with red rocks close to the sidewalk. The same things that make it lively are the things a buyer has to underwrite.",
    photo: photos.cathedral,
    photoNote:
      "Cathedral Rock, south of Uptown. Shown as regional context for red rock country, not as a photograph of Uptown itself.",
    facts: [
      { label: "Setting", value: "North of the Y, along State Route 89A" },
      { label: "Role", value: "The city’s visitor-oriented center" },
      { label: "On the street", value: "Galleries, shops, dining and sightseeing" },
      { label: "Just north", value: "Midgley Bridge and the mouth of Oak Creek Canyon" },
      { label: "Not the same street", value: "The 179 shops, including Tlaquepaque, sit south of the Y" },
      { label: "Watch for", value: "Traffic, parking, noise and mixed-use buildings" },
    ],
    sections: [
      {
        heading: "A visitor street",
        body: [
          "Uptown runs along 89A north of the Y. It is the part of Sedona organized around people who came to look: galleries, outfitters, restaurants and the red rocks at the end of the sidewalk. Residences are tucked above, behind and between those businesses, often on steeper lots than the west side.",
          "That character is consistent. Quiet is not. A weekday morning in January and a Saturday in March are different places on the same block. Jeep tours, delivery trucks and people looking for a parking space are part of the setting, not an exception you can write out of the purchase.",
        ],
      },
      {
        heading: "The canyon starts here",
        body: [
          "North of Uptown, 89A crosses Midgley Bridge and enters Oak Creek Canyon toward Slide Rock, West Fork and, eventually, Flagstaff. That canyon is a different landscape from the Village of Oak Creek, which is south of the city near Bell Rock. The names sound related. The drives are opposite directions.",
          "Schnebly Hill Road leaves the east side of town as a rough forest route. It is a scenic drive when it is open, not a commute you should assume. If a listing leans on that access, ask what the road is like in winter and after a storm, and whether the legal access is actually that road.",
        ],
      },
      {
        heading: "Living above the sidewalk",
        body: [
          "The appeal is being able to walk to dinner and a view. The cost is everything that makes the sidewalk busy. Parking for a resident is a different count from parking for a shop. Evening noise, early deliveries, outdoor lighting and tour traffic belong in the visit, not in a footnote after closing.",
          "Buildings here are often older and mixed in use. A residence over a gallery can be charming and still be a poor full-time home, or a poor rental, once you read the zoning, the association rules and the insurance form. Views are real. They are also shared with everyone walking the same street.",
        ],
      },
      {
        heading: "What the listing photo leaves out",
        body: [
          "For a purchase, investigate traffic, parking, noise, zoning and any restriction on the use you intend. Price the street, not only the sandstone. Then decide whether you want to be here in the busy season or whether you wanted the photograph of it.",
          "Uptown is inside the visitor core of the city, but the city and county line still deserves a check. Confirm jurisdiction, permits and whether a short stay is even allowed before you turn the view into an income assumption.",
        ],
      },
    ],
    checklistTitle: "Questions that matter here",
    checklist: [
      "Visit at the hour and season you would actually be there",
      "Count parking for residents, not only for the shop next door",
      "Walk the block in the evening and again when deliveries arrive",
      "Check zoning and any limit on short stays or events",
      "Ask about noise, outdoor lighting and shared walls or stairs",
      "Separate Uptown from the 179 shops south of the Y",
      "Confirm insurance and association rules for the intended use",
      "Do not treat Oak Creek Canyon, to the north, as part of this neighborhood",
    ],
    source: {
      label: "Visit Sedona: where to call home in red rock country",
      href: links.visit,
    },
    also: [
      { label: "City of Sedona", href: "https://www.sedonaaz.gov/" },
      { label: "Yavapai County", href: "https://www.yavapaiaz.gov/" },
      { label: "Coconino County", href: "https://www.coconino.az.gov/" },
    ],
  },
  {
    slug: "village-of-oak-creek",
    num: "03",
    kicker: "Area guide",
    cardKicker: "03 / Area guide",
    title: "Village of Oak Creek",
    excerpt: "A separate community near Bell Rock, south of the city.",
    lede: "The Village of Oak Creek sits in the Big Park area, south of Sedona and outside the city limits, with Bell Rock and Courthouse Butte as the landmarks. The landscape feels continuous. The jurisdiction does not.",
    photo: photos.bellRockRoad,
    photoNote:
      "Bell Rock from the Red Rock Scenic Byway, the landscape most associated with the Village of Oak Creek.",
    secondary: {
      photo: photos.bellRock,
      note: "A closer view of Bell Rock, south of the city.",
    },
    facts: [
      { label: "Setting", value: "Several miles south of the Y on State Route 179" },
      { label: "Jurisdiction", value: "Outside Sedona city limits" },
      { label: "County", value: "Big Park area, Yavapai County — confirm the parcel" },
      { label: "The road", value: "179 is the Red Rock All-American Road" },
      { label: "Landmarks", value: "Bell Rock and Courthouse Butte" },
      { label: "Not the same place", value: "Oak Creek Canyon is north of Uptown, toward Flagstaff" },
    ],
    sections: [
      {
        heading: "South of the city, on purpose",
        body: [
          "People fold the Village of Oak Creek into “Sedona” because the rocks do not stop at a legal line and the drive from the Y is a familiar one. For a property decision, the line matters. City of Sedona ordinances, building permits, housing programs and short-term rental rules do not automatically cross it.",
          "The community is the place the Census calls Big Park, in Yavapai County. That name is a prompt to look up the parcel, not a legal description you can copy from a webpage. A listing can say Sedona because the post office, the views or the agent’s habit say Sedona. The county recorder and the zoning map are the documents that count.",
          "Mailing addresses here are often associated with ZIP 86351, while much of the city uses 86336. Confirm the address with the property record. A ZIP code is not a jurisdiction.",
        ],
      },
      {
        heading: "The byway, Bell Rock and the village center",
        body: [
          "State Route 179 between the Y and the Village is the Red Rock All-American Road. It is a scenic drive and the only ordinary way in and out toward the city. Cathedral Rock sits along that drive, closer to the creek crossings than to the Village center. Bell Rock and Courthouse Butte are the landmarks that actually stand over the Village.",
          "The commercial center on 179 is smaller and more local than Uptown: groceries, dining, services and a few galleries, with visitor traffic that spikes when the trailheads fill. It is enough for many daily errands. It is not a second Uptown, and it is not the full service core of West Sedona. People who live here still drive north for some of what the city has, and south on 179 toward Interstate 17 when they are headed to the valley.",
          "Bell Rock Pathway and the loops around Courthouse Butte are among the most visited trails in the area. Living near a trailhead means the rocks are outside the door and, on a busy morning, so are other people’s cars. Walk the street when the lots are full before you treat that proximity as pure advantage.",
        ],
      },
      {
        heading: "Not one subdivision",
        body: [
          "“The Village” covers golf-course streets, quieter residential pockets, homes with a view of Bell Rock, and lots closer to the highway. Those are different purchases. A golf community can add a private rulebook on rentals, exterior changes and assessments that sits on top of whatever the county allows. Read it. The fairway view does not waive it.",
          "Cathedral Rock, Red Rock Crossing and the Back O’ Beyond side of the creek are nearby on the map and are not the Village center. If a listing uses those names interchangeably, ask which road you actually live on and how you reach the highway.",
        ],
      },
      {
        heading: "Oak Creek Canyon is the other direction",
        body: [
          "Oak Creek runs through red rock country, which is why the names collide. Oak Creek Canyon is the gorge north of Uptown, on 89A toward Flagstaff. The Village of Oak Creek is south of the city, on 179 toward Bell Rock and the interstate. A house in one is not a house in the other, and a weekend plan that assumes they are a few minutes apart is wrong.",
          "The distinction matters for access in bad weather, for which schools and services are close, and for which government you call. Write the direction down before you compare prices.",
        ],
      },
      {
        heading: "Rules, water and the fire district",
        body: [
          "Yavapai County, not the Sedona city council, is the government to start with for planning, building and the rules that apply outside the city. A city permit checklist is the wrong checklist until someone shows you that the city governs that lot. An HOA ban, a county rule and an insurance exclusion can all apply at once. None of them cancels the others.",
          "Water is often a private company, a shared system or a well, and sewer is often a septic tank rather than a city main. None of that is universal. Identify the source, who bills it, and what happens if a shared system needs a repair. Ask which fire district covers the street, how a truck gets in, and what an insurer will charge for that answer.",
          "Schools for the Village are part of the same Sedona–Oak Creek district that serves the city, including a local elementary campus in the Village. Assignment follows the address. Confirm it; do not inherit it from a neighborhood nickname.",
        ],
      },
    ],
    checklistTitle: "Jurisdiction first",
    checklist: [
      "Confirm the parcel is outside Sedona city limits and note Yavapai County on the record",
      "Do not apply a city permit or rental checklist until you know it governs this lot",
      "Treat ZIP 86351 as a clue, then verify the mailing address",
      "Read HOA or golf-course rules separately from county zoning",
      "Identify the water source and whether the home is on sewer or septic",
      "Ask which fire district responds and whether the road is an all-weather access",
      "Visit when the Bell Rock trailhead parking is full",
      "Keep Oak Creek Canyon, north of Uptown, off this comparison",
    ],
    source: {
      label: "Visit Sedona: where to call home in red rock country",
      href: links.visit,
    },
    also: [
      { label: "Yavapai County", href: "https://www.yavapaiaz.gov/" },
      { label: "City of Sedona", href: "https://www.sedonaaz.gov/" },
    ],
  },
];

export const guides: Guide[] = [
  {
    slug: "buying-property",
    category: "buy",
    kicker: "Buyer’s guide",
    cardKicker: "Buyer’s guide",
    title: "Buying property in Sedona: where to start",
    excerpt:
      "From title and inspections to water, insurance and association rules, build your due diligence checklist.",
    lede: "Start with two budgets and a specific use. Sedona rewards buyers who know which questions belong to a professional, and which ones they should be able to answer before they call one.",
    photo: photos.oakCreek,
    photoNote: "Oak Creek in fall. Landscape context for the area, not a property for sale.",
    facts: [
      { label: "First split", value: "A purchase budget and a separate budget for owning it each year" },
      { label: "The label is not the lot", value: "West Sedona, Uptown and the Village are not one legal place" },
      { label: "Water", value: "Confirm the source, the bill, and sewer or septic" },
      { label: "Access", value: "A driveway across another parcel needs a recorded right" },
      { label: "Use", value: "A home, a long-term rental and a short stay are different projects" },
      { label: "This page", value: "A checklist, not a broker and not an offer on a house" },
    ],
    sections: [
      {
        heading: "Two budgets, not one",
        body: [
          "Set a purchase budget and a separate annual ownership budget. The second is where insurance, property taxes, utilities, maintenance and association fees show up. A price that fits the offer can still fail the year that follows, especially if the insurance quote arrives after you have already decided the house is the one.",
          "Keep acquisition costs out of the romance. Inspections, title, recording and any repair you can already see are part of buying, not a surprise after it. If the roof, the septic tank or the drainage is a question, put a number next to the question before you treat the asking price as the price.",
          "Write both budgets down in the same note as the address. A budget that lives only in your head gets edited by the view.",
        ],
      },
      {
        heading: "Read the contract dates",
        body: [
          "The purchase contract is what sets the inspection period, the title review and the day you are expected to close. Those dates are negotiable until they are signed, and after that they are the schedule. Do not assume a standard Arizona timeline from a blog. Read the one in the document with your name on it.",
          "A seller’s disclosure is a place to start, not a substitute for an inspection. Treat it as the owner’s account of the house. Then hire someone whose job is to look at the structure, the roof, the drainage and the systems, and to tell you what the disclosure left out.",
          "If the home is on a septic system, put a septic inspection on that same list. If the driveway crosses another parcel, or the road is private, the title work has to show you have a right to use it. A beautiful approach without a recorded access is a different property from the one in the photograph.",
        ],
      },
      {
        heading: "Due diligence is local",
        body: [
          "Work with qualified local professionals to review title, disclosures, inspections, access, utilities and the regulations that apply to that parcel. The neighborhood name on a listing is not the legal description. Sedona straddles two counties, and the Village of Oak Creek is not in the city at all.",
          "Water is a question, not an assumption. Confirm the source, who bills it, and whether sewer or a septic system serves the home. The same question applies to electricity and to who maintains the road after a storm. A wash that is dry in April can run in the monsoon. Ask where the water goes on that lot, and whether the house has taken any.",
          "Insurance belongs in the local column too. A quote for “a house in Sedona” is not a quote for a house against the forest, on a steep drive, or used as a short-term rental. Get the quote for the address and the use.",
        ],
      },
      {
        heading: "Decide the use before the offer",
        body: [
          "A primary home, a long-term rental and a short-term rental are different projects. Permits, taxes, insurance and association rules change with the use. An HOA can prohibit the use the city would otherwise allow, and the county can be the government that matters if the parcel is outside the city. Confirm the use is allowed before you commit.",
          "If you do not yet know the use, you do not yet know the carrying cost or the insurance. That is a reason to slow the offer down, not a reason to guess and revise it after closing.",
        ],
      },
      {
        heading: "Who does which job",
        body: [
          "An inspector looks at the building. A title company traces the ownership, the liens and the easements. An appraiser’s opinion of value, when you need one, is a separate engagement from the listing price. None of those people is a substitute for reading the rules that govern the parcel, or for an insurer’s answer on coverage.",
          "This guide is a checklist, not representation. Sedona Invest does not sell property and does not advise on a specific purchase. Take the questions to someone who is licensed where the property sits.",
        ],
      },
    ],
    checklistTitle: "A first due diligence list",
    checklist: [
      "Purchase budget and a separate annual carrying budget",
      "The use you intend, written down before the offer",
      "City, county or association jurisdiction for the parcel",
      "Contract dates for inspection, title and closing",
      "Seller disclosure, read as a starting account and not a survey",
      "Title, access and any shared road or driveway",
      "Water source and sewer or septic, including a septic inspection if needed",
      "Where storm water goes, and whether the lot has flooded",
      "Insurance quote for that address and that use",
      "Inspection scope: structure, drainage, roof and systems",
    ],
    source: {
      label: "City of Sedona housing resources",
      href: links.housing,
    },
    also: [
      { label: "U.S. Census QuickFacts", href: links.census },
      { label: "Yavapai County", href: "https://www.yavapaiaz.gov/" },
      { label: "Coconino County", href: "https://www.coconino.az.gov/" },
    ],
  },
  {
    slug: "short-term-rentals",
    category: "rental",
    kicker: "Local regulations",
    cardKicker: "Local regulations",
    title: "What to know about short-term rentals",
    excerpt:
      "Jurisdiction, permits and tax obligations decide whether a rental plan is even possible.",
    lede: "A red rock view is not a rental license. In Sedona the first question is which government, which association and which insurer actually govern the property.",
    photo: photos.sunset,
    photoNote:
      "Cathedral Rock at sunset. Illustrative landscape; not a rental property.",
    facts: [
      { label: "Inside the city", value: "A state tax license and a city permit come before advertising" },
      { label: "Outside the city", value: "Village of Oak Creek follows a different government" },
      { label: "Still not enough", value: "An HOA rule or an insurance exclusion can stop the plan" },
      { label: "Events", value: "The city restricts special events at short-term rentals" },
      { label: "The income", value: "A scenario you can change, not a feature of the view" },
      { label: "This page", value: "Not the ordinance. Read the current official rules." },
    ],
    sections: [
      {
        heading: "Inside the City of Sedona",
        body: [
          "For properties within the City of Sedona, owners must obtain an Arizona Transaction Privilege Tax license and a city short-term rental permit before advertising and renting. The city also restricts special events at short-term rentals. Both points come from the city’s own description of the program. Fees, occupancy limits and operating rules sit in the current ordinance, and they change.",
          "Read that ordinance before you model income. This page is not a copy of it and it will not stay as current as the city website. If the house is inside the city, the permit is a condition of advertising, not a courtesy you sort out after the first guest.",
        ],
      },
      {
        heading: "Outside the city is a different file",
        body: [
          "The Village of Oak Creek is the example people get wrong, because it looks like Sedona and is not in the city. A rule you printed from sedonaaz.gov may not govern that parcel. Yavapai County, and any association on the lot, is where that file starts. Other streets people casually call Sedona can fall outside the city as well, including along the county line.",
          "Do not transfer a city permit checklist onto a county parcel, and do not assume the county is silent because the city published a page. Look up the jurisdiction on the parcel, then read that government’s current rental rules. They are allowed to be different.",
        ],
      },
      {
        heading: "A permit is not the whole permission",
        body: [
          "Where a city permit is required, it still does not override an HOA prohibition, a deed restriction or an insurance exclusion. Golf-course and subdivision rules in and around Sedona often say more about rentals than the zoning map does. A lender’s documents can add another limit. All of them can apply at once.",
          "Do not assume a permit is available for a specific house, that a previous owner’s permit transfers, or that a permit produces a specific income. Ask the question of the government, the association and the insurer in writing, and keep the answers with the address.",
        ],
      },
      {
        heading: "The year is not twelve peak months",
        body: [
          "Occupancy, nightly rates and cleaning costs move. Taxes, permit costs, utilities, supplies and someone to meet a guest do not disappear in a quiet month. A summer monsoon week, a winter weekday and a spring holiday are not the same business. Build the plan from the allowed use and the costs you cannot skip, then vary the revenue until the slow month still makes sense to you.",
          "Special events are a separate temptation. The city restricts them at short-term rentals. A wedding, a photo shoot or a large gathering is not a footnote you add to the nightly rate. If the plan depends on events, confirm they are allowed before the plan depends on them.",
        ],
      },
      {
        heading: "Underwrite the slow month",
        body: [
          "Put the purchase price, the rent you are willing to assume, the vacancy and the operating costs into the calculator on this site and then change every input. The default figures are illustrations. They are not a Sedona rent survey and they are not a forecast.",
          "If the purchase only works at the busiest rate you have heard, it does not work yet. Refuse any income number you cannot vary. The view is not the underwriting.",
        ],
      },
    ],
    checklistTitle: "Before you underwrite rent",
    checklist: [
      "Confirm city versus county jurisdiction on the parcel",
      "Read the current short-term rental rules for that jurisdiction",
      "List the tax license and the permit as steps before advertising",
      "Check HOA, deed and golf-course restrictions separately",
      "Ask an insurer whether short stays are covered at that address",
      "Treat special events as their own question, not as extra rent",
      "List taxes, permits, cleaning and utilities as operating costs",
      "Run a slow month, not only a holiday week",
      "Refuse any income number you cannot vary in a spreadsheet",
    ],
    source: {
      label: "City of Sedona vacation rental rules",
      href: links.rentals,
    },
    also: [
      { label: "Yavapai County", href: "https://www.yavapaiaz.gov/" },
      { label: "City of Sedona", href: "https://www.sedonaaz.gov/" },
    ],
  },
  {
    slug: "housing-data",
    category: "market",
    kicker: "Market intelligence",
    cardKicker: "Market intelligence",
    title: "What does a $786,800 median value mean?",
    excerpt:
      "Census housing estimates describe the recent past. They are not today’s listings or closed sales.",
    lede: "The figure is real, public and easy to misuse. It is a Census estimate of owner-occupied home value for 2020–2024, not the price of the house you are looking at.",
    photo: photos.airportMesa,
    photoNote:
      "Sedona from the airport mesa. A wide view of the city, which is also what a citywide median is: one number for many different places.",
    facts: [
      { label: "The figure", value: "$786,800 median value of owner-occupied homes" },
      { label: "The window", value: "American Community Survey, 2020–2024, pooled" },
      { label: "The place", value: "Sedona city. The Village of Oak Creek is outside it" },
      { label: "Beside it", value: "9,778 people estimated in the city on July 1, 2024" },
      { label: "Tenure", value: "72.6% of occupied housing was owner-occupied" },
      { label: "Not in the table", value: "This week’s listings, closed sales, or a forecast" },
    ],
    sections: [
      {
        heading: "What the Census published",
        body: [
          "The U.S. Census Bureau’s QuickFacts for Sedona city report a median value of $786,800 for owner-occupied housing units, from the American Community Survey, 2020–2024. The same table is the source for the city’s July 1, 2024 population estimate of 9,778 and an owner-occupied housing rate of 72.6%.",
          "Those are two different products on one page. The housing figures are a five-year sample. The population figure is an estimate for a single date. Both are about the city. Neither is a listing feed.",
          "A median is the middle of a distribution. Half of the owner-occupied homes in the estimate sit below it and half sit above. It is not an average, so a handful of very high values do not drag it the way a mean would. It is not a typical listing either.",
        ],
      },
      {
        heading: "What it is not",
        body: [
          "It is not the median asking price of homes on the market today. It is not the median price of homes that recently sold. An asking price is a seller’s hope for one house. A closed sale is a price someone paid. The Census figure is an estimate of value for owner-occupied homes across five years.",
          "Owner-occupied is a filter. Vacant homes and much of the rental stock are not what this median is describing. A view lot, a condo near 89A and a house on a well can all sit inside the city statistic and still be different markets. Survey estimates also lag the week you are shopping.",
        ],
      },
      {
        heading: "The boundary is doing quiet work",
        body: [
          "QuickFacts for Sedona city stops at the city limits. The Village of Oak Creek, in the Big Park area near Bell Rock, is outside that line. People fold it into “the Sedona market” because the drive is short. The table does not. Comparing a Village sale with this median is a comparison across a boundary, and it should be labeled as one.",
          "Inside the city, West Sedona and Uptown are not published here as separate medians. A single number cannot tell you which of those streets you are standing on. Use it as the wide shot from Airport Mesa: one frame, many houses, no address.",
        ],
      },
      {
        heading: "How to put a comp next to it",
        body: [
          "Write the Census figure down once, with the words “ACS 2020–2024, owner-occupied, Sedona city.” Then build a separate note for the property in front of you. Match type first: a condo with condos, a house with houses, a view with a view that is actually similar. Match location second, at the street and the jurisdiction, not at the word Sedona.",
          "Recent closed sales beat an old estimate when you are deciding what to offer. Condition, access, drainage, an HOA and the permitted use belong in that note. The $786,800 does not get updated by averaging it with a listing you saw online. That produces a private number with no source.",
          "When you need an opinion of value, hire a licensed appraiser or ask a local broker to walk through comparable sales. This site does not do either.",
        ],
      },
      {
        heading: "How to hold the number",
        body: [
          "The owner-occupied rate is context of the same kind. Most occupied housing in the estimate was lived in by owners. That says something about the stock in those years and nothing about whether the next house can be rented, or for how much.",
          "Sedona Invest repeats these figures because they are public and sourced. We do not update them into a private price index, and we do not forecast where they go next. When the Census replaces the table, the sentence should be replaced with it. Until then, cite it as what it is.",
        ],
      },
    ],
    checklistTitle: "Using the figure well",
    checklist: [
      "Cite it as a 2020–2024 ACS estimate of owner-occupied value",
      "Keep the July 2024 population estimate on its own date",
      "Do not quote it as today’s median asking or sale price",
      "Say “Sedona city” so the Village is not silently included",
      "Separate condos, houses and view premiums in your own notes",
      "Pair it with recent comps for the specific property type and street",
      "Do not average it with a listing to invent a new index",
      "Ask a licensed appraiser or broker when you need a value opinion",
    ],
    source: {
      label: "U.S. Census Bureau QuickFacts: Sedona city, Arizona",
      href: links.census,
    },
    also: [
      { label: "City of Sedona", href: "https://www.sedonaaz.gov/" },
    ],
  },
];

export const guideFilters = [
  { id: "all", label: "All insights" },
  { id: "buy", label: "Buying property" },
  { id: "rental", label: "Rental strategy" },
  { id: "market", label: "Market & costs" },
] as const;

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}

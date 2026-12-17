/**
 * Route pages: /taxi/<slug> (English only for now).
 * Each page targets searches such as "taxi Luton to Heathrow". Keep the text specific to the route
 * (distance, time, terminals, charges): copy-paste pages with only the town name changed are
 * ignored by Google.
 *
 * Distances and times are APPROXIMATE road figures from Luton town centre, for the client to check.
 * The "from" fare shown on the page is worked out from config/pricing.ts (day rate, 1–4 passengers)
 * so it always matches the online estimate rates.
 */
import { images, type Photo } from "@/config/images";

export type RouteFaq = { q: string; a: string };

export type TaxiRoute = {
  /** Web address: /taxi/<slug> */
  slug: string;
  /** Where the trip goes, as written in sentences ("Heathrow Airport"). */
  to: string;
  /** Short name for link lists ("Heathrow"). */
  short: string;
  /** Search-result title, 43 characters at most (the site name is added after it). */
  seoTitle: string;
  /** Page heading. */
  title: string;
  /** Search-result description, 110–160 characters. */
  description: string;
  lead: string;
  /** Approximate road miles from Luton. */
  miles: number;
  /** Typical drive time, written out ("45 minutes to an hour"). */
  time: string;
  /** Main roads, written out. */
  via: string;
  /** Id in config/airport-fees.ts when the trip ends at an airport. */
  airportFeeId?: string;
  photo: Photo;
  sections: Array<{ title: string; text: string }>;
  faqs: RouteFaq[];
};

export const routes: readonly TaxiRoute[] = [
  {
    slug: "luton-to-heathrow",
    to: "Heathrow Airport",
    short: "Heathrow",
    seoTitle: "Taxi Luton to Heathrow Airport",
    title: "Taxi from Luton to Heathrow Airport.",
    description:
      "Pre-booked taxi from Luton to Heathrow Airport, all terminals. About 35 miles via the M1 and M25, with flight tracking on the way back. Get an instant estimate.",
    lead: "Door-to-door taxis between Luton and Heathrow, Terminals 2, 3, 4 and 5, with room for luggage and flight tracking for your return.",
    miles: 35,
    time: "45 minutes to an hour, longer in rush hour",
    via: "the M1 and the M25",
    airportFeeId: "heathrow",
    photo: images.airportTransfers,
    sections: [
      {
        title: "Luton to Heathrow by taxi",
        text: "Heathrow is the airport most of our Luton customers fly long-haul from. The drive is about 35 miles: down the M1 to the M25, then west round the M25 to the Heathrow spur. Outside rush hour it takes 45 minutes to an hour. For a morning departure we usually leave extra time, because the M25 between the M1 and the M4 is one of the busiest stretches in the country.",
      },
      {
        title: "Which terminal?",
        text: "Tell us your airline or terminal when you book. Heathrow has four terminals in use: Terminal 2 and Terminal 3 share the central area, Terminal 4 and Terminal 5 have their own roads. Your driver takes you straight to the right drop-off zone, so there is no Heathrow Express or terminal transfer to deal with.",
      },
      {
        title: "Heathrow to Luton: coming home",
        text: "Give us your flight number and we follow your flight, so your driver is there when you land, not when the plane was due. We agree the meeting point with you in advance. If you land late at night, our night rate applies from 23:00 to 06:00.",
      },
      {
        title: "Better than the train or a car park",
        text: "By train you would change in London with your luggage; driving yourself means Heathrow parking for the whole trip. A taxi from your door in Luton, Dunstable, Harpenden or Houghton Regis to the terminal is often the simplest option, especially for families and groups of up to six in our Mercedes Vito.",
      },
    ],
    faqs: [
      {
        q: "How long does a taxi from Luton to Heathrow take?",
        a: "Usually 45 minutes to an hour. In weekday rush hour on the M25 allow up to an hour and a half. We plan the pickup time around your flight.",
      },
      {
        q: "Is the Heathrow drop-off charge included?",
        a: "Heathrow charges every car that drops off at a terminal. Your online estimate shows it as a separate airport fee, and we confirm the final amount with your quote.",
      },
      {
        q: "Can you pick me up from Heathrow and bring me back to Luton?",
        a: "Yes. Book your return with your flight number and we track your flight and meet you at the agreed point.",
      },
    ],
  },
  {
    slug: "luton-to-gatwick",
    to: "Gatwick Airport",
    short: "Gatwick",
    seoTitle: "Taxi Luton to Gatwick Airport",
    title: "Taxi from Luton to Gatwick Airport.",
    description:
      "Taxi from Luton to Gatwick Airport, North and South Terminal. About 70 miles via the M1, M25 and M23, door to door with luggage. Get an instant estimate.",
    lead: "Door-to-door taxis between Luton and Gatwick, North and South Terminal, with no train changes in London and flight tracking for your return.",
    miles: 70,
    time: "about an hour and a half, longer in rush hour",
    via: "the M1, the M25 and the M23",
    airportFeeId: "gatwick",
    photo: images.airportTransfers,
    sections: [
      {
        title: "Luton to Gatwick by taxi",
        text: "Gatwick is on the other side of London, about 70 miles from Luton. We take the M1 to the M25 and go round the western side to the M23, which avoids central London. The drive is about an hour and a half when the roads are clear. For early flights we leave in good time, as the M25 around Heathrow and the M23 junction can slow down quickly.",
      },
      {
        title: "North or South Terminal",
        text: "Gatwick has two terminals, linked by a free shuttle train. Check which one your airline uses and tell us when you book: your driver drops you at the right one, so you do not need the shuttle with your bags.",
      },
      {
        title: "Gatwick to Luton: coming home",
        text: "We track your flight, so a delay does not leave you stranded. Your driver meets you at the agreed point and brings you home to Luton or anywhere nearby. Late landings after 23:00 use our night rate.",
      },
      {
        title: "Why not the train?",
        text: "The train from Luton to Gatwick means a change in London or a long Thameslink ride with luggage, and early flights leave before the first trains. For two or more people, a taxi is often similar in cost and far easier.",
      },
    ],
    faqs: [
      {
        q: "How long is the taxi from Luton to Gatwick?",
        a: "About an hour and a half outside rush hour. In heavy M25 traffic it can take two hours, so we plan the pickup around your check-in time.",
      },
      {
        q: "Does Gatwick charge for dropping off?",
        a: "Yes, Gatwick has a drop-off charge at both terminals. It appears as a separate airport fee on your estimate and we confirm it with your quote.",
      },
      {
        q: "Can six people travel together to Gatwick?",
        a: "Yes. Our Mercedes Vito 114 takes up to six passengers with luggage.",
      },
    ],
  },
  {
    slug: "luton-to-stansted",
    to: "Stansted Airport",
    short: "Stansted",
    seoTitle: "Taxi Luton to Stansted Airport",
    title: "Taxi from Luton to Stansted Airport.",
    description:
      "Taxi from Luton to Stansted Airport in about an hour, across Hertfordshire with no trip into London. Door to door, with flight tracking. Get an estimate.",
    lead: "Cross-country taxis between Luton and Stansted, without going into London, with luggage space and flight tracking for your return.",
    miles: 47,
    time: "about an hour",
    via: "the A505, the A1(M) and the M11 (or the M25 when it is quicker)",
    airportFeeId: "stansted",
    photo: images.airportTransfers,
    sections: [
      {
        title: "Luton to Stansted by taxi",
        text: "Stansted is about 47 miles from Luton, and there is no direct train between the two. By taxi we go across Hertfordshire, usually by the A505 and A1(M) towards the M11, or round the M25 when traffic is better that way. The trip takes about an hour.",
      },
      {
        title: "One terminal, easy drop-off",
        text: "Stansted has a single terminal, and your driver drops you at the terminal forecourt. The airport charges for dropping off and picking up at the terminal, and your estimate shows that fee separately.",
      },
      {
        title: "Stansted to Luton: coming home",
        text: "Many low-cost flights land at Stansted late in the evening. Give us your flight number: we follow it and your driver meets you when you land, then takes you straight home to Luton, Dunstable or Harpenden.",
      },
    ],
    faqs: [
      {
        q: "Is there a train from Luton to Stansted?",
        a: "Not a direct one. By public transport you would travel via London or take a long coach journey, so a taxi is usually much quicker.",
      },
      {
        q: "How much is the Stansted drop-off fee?",
        a: "Stansted charges for drop-off and pick-up at the terminal. The current fee is shown as a separate line on your online estimate.",
      },
      {
        q: "Can you meet me off a late flight into Stansted?",
        a: "Yes. We track your flight and work late-night arrivals at our night rate.",
      },
    ],
  },
  {
    slug: "luton-to-london-city-airport",
    to: "London City Airport",
    short: "London City Airport",
    seoTitle: "Taxi Luton to London City Airport",
    title: "Taxi from Luton to London City Airport.",
    description:
      "Taxi from Luton to London City Airport in the Docklands. About 40 miles via the M1 and the North Circular, ideal for business trips. Get an instant estimate.",
    lead: "Taxis between Luton and London City Airport in the Docklands, for business trips and short European flights.",
    miles: 40,
    time: "an hour to an hour and a quarter",
    via: "the M1 and the A406 North Circular",
    airportFeeId: "london-city",
    photo: images.airportTransfers,
    sections: [
      {
        title: "Luton to London City by taxi",
        text: "London City Airport is in the Royal Docks in east London, about 40 miles from Luton. We drive down the M1 and across on the A406 North Circular, which keeps us out of the Congestion Charge zone. The trip takes an hour to an hour and a quarter.",
      },
      {
        title: "Made for business travel",
        text: "City Airport is small and quick to get through, which is why business travellers use it. A taxi from your home or office in Luton gets you to the door with your laptop bag and no changes on the Underground or DLR. Businesses with a corporate account can arrange airport runs for staff and visitors through one point of contact.",
      },
      {
        title: "London City to Luton",
        text: "We track your flight home and meet you at arrivals. Evening flights often land in the rush hour, so we plan the drive back around the North Circular traffic.",
      },
    ],
    faqs: [
      {
        q: "Do you go through the Congestion Charge zone to get to City Airport?",
        a: "Normally no. The usual route uses the North Circular and stays outside the zone.",
      },
      {
        q: "Do you work with companies?",
        a: "Ask us about a corporate account: staff and client airport trips are arranged through one point of contact.",
      },
    ],
  },
  {
    slug: "luton-to-london",
    to: "central London",
    short: "Central London",
    seoTitle: "Taxi from Luton to London",
    title: "Taxi from Luton to London.",
    description:
      "Taxi from Luton to central London, hotels, stations and offices. About 33 miles via the M1, door to door in a licensed taxi. Get an instant estimate.",
    lead: "Door-to-door taxis from Luton to central London: hotels, stations, hospitals, offices and events, in an electric LEVC TX e or a Mercedes Vito.",
    miles: 33,
    time: "an hour to an hour and a quarter",
    via: "the M1 and the A41 or A1",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to London by taxi",
        text: "Central London is about 33 miles from Luton. We head down the M1 and into town by the A41 or A1, depending on where you are going and the traffic. Most trips take an hour to an hour and a quarter.",
      },
      {
        title: "Congestion Charge and ULEZ",
        text: "Our LEVC TX e is an electric taxi that meets ULEZ standards, so there is no ULEZ charge in it. If your trip enters the Congestion Charge zone during charging hours, the charge is added to the estimate automatically, so there are no surprises.",
      },
      {
        title: "Stations, hotels and events",
        text: "We take passengers to King's Cross, St Pancras, Euston and Paddington, to hotels and hospitals, and to events at Wembley, the O2 and the West End. For a night out, book your return in advance and your driver will meet you at an agreed time and place.",
      },
    ],
    faqs: [
      {
        q: "Is a taxi to London quicker than the train?",
        a: "Thameslink is quick station to station, but a taxi takes you door to door with no changes, which often wins with luggage, children or a late finish.",
      },
      {
        q: "Will I pay the Congestion Charge?",
        a: "Only if the trip goes into the zone during charging hours. The estimate adds it for you.",
      },
    ],
  },
  {
    slug: "luton-to-birmingham",
    to: "Birmingham",
    short: "Birmingham",
    seoTitle: "Taxi from Luton to Birmingham",
    title: "Taxi from Luton to Birmingham.",
    description:
      "Long-distance taxi from Luton to Birmingham, the city centre, NEC and Birmingham Airport. About 80 miles via the M1 and M6. Get an instant estimate.",
    lead: "Long-distance taxis from Luton to Birmingham city centre, the NEC and Birmingham Airport, door to door.",
    miles: 80,
    time: "about an hour and a half",
    via: "the M1 and the M6",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Birmingham by taxi",
        text: "Birmingham is about 80 miles from Luton, straight up the M1 and across on the M6. The drive takes about an hour and a half, a little less to the NEC and Birmingham Airport on the east side of the city.",
      },
      {
        title: "NEC, Birmingham Airport and the city centre",
        text: "We drive customers to exhibitions and concerts at the NEC and Resorts World, to flights from Birmingham Airport, and to New Street station, hotels and offices in the city centre. For events, we can wait or come back for you at an agreed time.",
      },
      {
        title: "One car, no changes",
        text: "By train from Luton you would change in London or at Bedford. For groups or anyone with luggage, a single taxi door to door is simpler, and our Mercedes Vito takes up to six people.",
      },
    ],
    faqs: [
      {
        q: "Do you also go to Birmingham Airport?",
        a: "Yes. Tell us your flight and we take you to the terminal; Birmingham Airport's drop-off fee is added to the estimate.",
      },
      {
        q: "Can you bring me back from Birmingham the same day?",
        a: "Yes. Book a return and we agree a time and place to collect you.",
      },
    ],
  },
];

export const getRoute = (slug: string): TaxiRoute | undefined => routes.find((r) => r.slug === slug);

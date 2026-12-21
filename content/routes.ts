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
  {
    slug: "luton-to-cardiff",
    to: "Cardiff",
    short: "Cardiff",
    seoTitle: "Taxi from Luton to Cardiff",
    title: "Taxi from Luton to Cardiff.",
    description:
      "Long-distance taxi from Luton to Cardiff and back, about 150 miles via the M4. City centre, stadium events and Cardiff Airport. Get an instant estimate.",
    lead: "Door-to-door taxis between Luton and Cardiff for matches, concerts, family visits and Cardiff Airport, with one driver all the way.",
    miles: 150,
    time: "about two and three-quarter hours",
    via: "the M1, the M25 and the M4 over the Prince of Wales Bridge",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Cardiff by taxi",
        text: "Cardiff is about 150 miles from Luton. We go down the M1, round the M25 and west along the M4, crossing into Wales on the Prince of Wales Bridge. With a short break on the way, the drive takes about two and three-quarter hours, and there are no tolls on the Severn crossings any more.",
      },
      {
        title: "Principality Stadium, city centre and Cardiff Airport",
        text: "We take groups to rugby internationals and concerts at the Principality Stadium, students to Cardiff University, and passengers to flights from Cardiff Airport near Rhoose. On big event days the city centre closes roads, so we agree a drop-off and pickup point near the stadium in advance.",
      },
      {
        title: "Cardiff to Luton: the trip home",
        text: "A taxi from Cardiff to Luton is just as easy to book. If you are landing at Luton Airport and heading to Wales, or coming back to Luton after an event, give us the time and place and your driver will be there. Late finishes after 23:00 use our night rate.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Luton to Cardiff?",
        a: "About two and three-quarter hours, depending on M25 and M4 traffic. We can stop for a break on the way.",
      },
      {
        q: "Can a group travel to a match in Cardiff together?",
        a: "Yes. Our Mercedes Vito takes up to six passengers, and we can bring you back after the final whistle.",
      },
    ],
  },
  {
    slug: "luton-to-york",
    to: "York",
    short: "York",
    seoTitle: "Taxi from Luton to York",
    title: "Taxi from Luton to York.",
    description:
      "Long-distance taxi from Luton to York and from York to Luton, about 175 miles up the M1 and A64. One car, door to door, with luggage. Get an instant estimate.",
    lead: "Long-distance taxis between Luton and York, for university moves, family visits and Luton Airport arrivals heading north.",
    miles: 175,
    time: "about three hours",
    via: "the M1, the A1(M) and the A64",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to York by taxi",
        text: "York is about 175 miles north of Luton. We take the M1 north to Leeds and the A1(M) and A64 to York, or the A1 the whole way when the M1 is busy. The drive takes about three hours, and we stop for a break whenever you like.",
      },
      {
        title: "University moves and family trips",
        text: "Many of our York trips are students going to the University of York or York St John with a car full of belongings, and families visiting them. One taxi with a big boot is often easier and cheaper than several train tickets and a change at Peterborough or London.",
      },
      {
        title: "Taxi from York to Luton Airport",
        text: "We also bring passengers from York down to Luton Airport for early flights, and collect them when they land. We plan the pickup time around your check-in, so you are not waiting for the first train of the morning.",
      },
    ],
    faqs: [
      {
        q: "Do you drive from York to Luton Airport?",
        a: "Yes. Give us your flight time and we work out when to collect you in York.",
      },
      {
        q: "Can you carry a student's belongings to York?",
        a: "Yes. Tell us roughly what you are bringing and we send the Mercedes Vito if you need the extra space.",
      },
    ],
  },
  {
    slug: "luton-to-coventry",
    to: "Coventry",
    short: "Coventry",
    seoTitle: "Taxi from Luton to Coventry",
    title: "Taxi from Luton to Coventry.",
    description:
      "Taxi from Luton to Coventry, the universities, CBS Arena and the hospital. About 70 miles via the M1 and M6, door to door. Get an instant estimate.",
    lead: "Taxis between Luton and Coventry for students, hospital visits, events at the CBS Arena and business trips.",
    miles: 70,
    time: "about an hour and a quarter",
    via: "the M1 and the M6 (or the M45 and A45)",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Coventry by taxi",
        text: "Coventry is about 70 miles from Luton. We drive up the M1 and either across on the M6 or through Dunchurch on the M45 and A45, whichever is clearer. Most trips take about an hour and a quarter.",
      },
      {
        title: "Universities, hospital and CBS Arena",
        text: "We regularly drive students and parents to the University of Warwick and Coventry University, visitors to University Hospital at Walsgrave, and fans to the CBS Arena. Tell us the exact building or entrance and your driver will take you to the door.",
      },
      {
        title: "Coventry to Luton and Luton Airport",
        text: "Coventry has no quick rail link to Luton Airport, so many travellers book a taxi from Coventry to Luton for their flight. We collect you from home and drop you at the terminal with your luggage.",
      },
    ],
    faqs: [
      {
        q: "How long does a taxi from Coventry to Luton Airport take?",
        a: "About an hour and a quarter in normal traffic. We add time for the M1 in rush hour.",
      },
      {
        q: "Do you go to the University of Warwick campus?",
        a: "Yes. Give us the hall or building name and we drop you there.",
      },
    ],
  },
  {
    slug: "luton-to-stoke-on-trent",
    to: "Stoke-on-Trent",
    short: "Stoke-on-Trent",
    seoTitle: "Taxi from Luton to Stoke-on-Trent",
    title: "Taxi from Luton to Stoke-on-Trent.",
    description:
      "Taxi from Luton to Stoke-on-Trent and Stoke to Luton, about 120 miles via the M1 and M6. Door to door, with luggage space. Get an instant estimate online.",
    lead: "Long-distance taxis between Luton and Stoke-on-Trent, door to door with one driver and no changes.",
    miles: 120,
    time: "about two hours",
    via: "the M1, the M6 and the A500",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Stoke by taxi",
        text: "Stoke-on-Trent is about 120 miles from Luton. We take the M1 north, join the M6 near Rugby and leave it for the A500 into the Potteries. The journey takes about two hours outside rush hour.",
      },
      {
        title: "Who books this trip",
        text: "Our Stoke runs are often family visits, people moving home with a lot of luggage, students at Keele and Staffordshire University, and visitors to the Royal Stoke University Hospital. We take you to the exact address, not just the town centre.",
      },
      {
        title: "Stoke-on-Trent to Luton Airport",
        text: "Flying from Luton? A taxi from Stoke to Luton Airport avoids changing trains at Milton Keynes or London with your cases. We follow your flight on the way back and meet you when you land.",
      },
    ],
    faqs: [
      {
        q: "How far is Stoke-on-Trent from Luton?",
        a: "About 120 miles by road, usually around two hours by taxi.",
      },
      {
        q: "Can I book a taxi from Stoke to Luton Airport for an early flight?",
        a: "Yes. We work through the night, and trips between 23:00 and 06:00 use the night rate.",
      },
    ],
  },
  {
    slug: "luton-to-portsmouth",
    to: "Portsmouth",
    short: "Portsmouth",
    seoTitle: "Taxi from Luton to Portsmouth",
    title: "Taxi from Luton to Portsmouth.",
    description:
      "Taxi from Luton to Portsmouth, the ferry port and the naval base, about 110 miles via the M25 and A3. Portsmouth to Luton too. Get an instant estimate.",
    lead: "Taxis between Luton and Portsmouth for ferries, cruises, the naval base and the university, with plenty of room for luggage.",
    miles: 110,
    time: "about two hours",
    via: "the M1, the M25 and the A3",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Portsmouth by taxi",
        text: "Portsmouth is about 110 miles from Luton. We go down the M1, round the M25 and south on the A3 past Guildford, or by the M3 and M27 when the A3 is slow. The trip takes about two hours.",
      },
      {
        title: "Ferry port and cruise terminal",
        text: "We drop passengers at Portsmouth International Port for ferries to France, Spain and the Channel Islands, and at the Gunwharf and Wightlink terminals for the Isle of Wight. Give us your sailing time and we make sure you arrive before check-in closes.",
      },
      {
        title: "Portsmouth to Luton and Luton Airport",
        text: "Coming back from a ferry, or flying out of Luton? A taxi from Portsmouth to Luton Airport takes you straight there with no change in London. Naval and university travellers use this route too.",
      },
    ],
    faqs: [
      {
        q: "Can you take me to the Portsmouth ferry port?",
        a: "Yes. Tell us your sailing and terminal and we drop you at the right check-in.",
      },
      {
        q: "How long is a taxi from Portsmouth to Luton?",
        a: "About two hours, longer if the M25 is busy. We plan around your flight or appointment.",
      },
    ],
  },
  {
    slug: "luton-to-chippenham",
    to: "Chippenham",
    short: "Chippenham",
    seoTitle: "Taxi from Luton to Chippenham",
    title: "Taxi from Luton to Chippenham.",
    description:
      "Taxi from Luton to Chippenham in Wiltshire, about 100 miles via the M25 and M4. Luton Airport pickups and drop-offs, door to door. Get an instant estimate.",
    lead: "Taxis between Luton and Chippenham in Wiltshire, often for Luton Airport flights and family visits.",
    miles: 100,
    time: "about an hour and three-quarters",
    via: "the M1, the M25 and the M4 to junction 17",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Chippenham by taxi",
        text: "Chippenham is about 100 miles west of Luton. We take the M1 and M25 to the M4, then follow the M4 to junction 17 and the A350 into town. The drive takes about an hour and three-quarters.",
      },
      {
        title: "Luton Airport to Chippenham",
        text: "Most of our Chippenham journeys start or end at Luton Airport. There is no direct train, so after a flight a taxi is the easiest way home to Chippenham, Corsham or Calne. We track your flight and meet you on arrival.",
      },
      {
        title: "Chippenham to Luton",
        text: "For outbound flights we collect you from home in Chippenham in good time for check-in. Early departures mean a night-time pickup, which uses our night rate between 23:00 and 06:00.",
      },
    ],
    faqs: [
      {
        q: "Is there a direct train from Chippenham to Luton Airport?",
        a: "No. You would change in London, so many travellers prefer a taxi door to door.",
      },
      {
        q: "Do you also cover Bath and Swindon?",
        a: "Yes. We drive to any address in Wiltshire and the West Country; get an estimate for your exact trip.",
      },
    ],
  },
  {
    slug: "luton-to-slough",
    to: "Slough",
    short: "Slough",
    seoTitle: "Taxi from Luton to Slough",
    title: "Taxi from Luton to Slough.",
    description:
      "Taxi from Luton to Slough, Windsor and the Thames Valley business parks, about 35 miles via the M1, M25 and M4. Door to door. Get an instant estimate.",
    lead: "Taxis between Luton and Slough for business trips, family visits and onward travel to Windsor and Heathrow.",
    miles: 35,
    time: "about 50 minutes",
    via: "the M1, the M25 and the M4",
    photo: images.corporate,
    sections: [
      {
        title: "Luton to Slough by taxi",
        text: "Slough is about 35 miles from Luton: down the M1, west on the M25 and a short run along the M4. Outside rush hour the drive takes about 50 minutes, so it works well for a meeting or a day visit.",
      },
      {
        title: "Business trips to the Slough Trading Estate",
        text: "Slough Trading Estate and the business parks along the M4 are home to many large companies. Businesses with a corporate account can book staff and client trips between Luton, Slough and Heathrow on one monthly invoice.",
      },
      {
        title: "Windsor, weddings and family visits",
        text: "We also drive families from Luton to Slough for weddings and family visits, and on to Windsor and Legoland. Book a return and we collect you at the agreed time.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Luton to Slough?",
        a: "About 50 minutes outside rush hour. Allow longer on weekday mornings on the M25.",
      },
      {
        q: "Can you combine Slough with a Heathrow drop-off?",
        a: "Yes. Tell us all your stops when you book and the estimate includes them.",
      },
    ],
  },
  {
    slug: "luton-to-manchester",
    to: "Manchester",
    short: "Manchester",
    seoTitle: "Taxi from Luton to Manchester",
    title: "Taxi from Luton to Manchester.",
    description:
      "Long-distance taxi from Luton to Manchester and Manchester Airport, about 165 miles via the M1 and M6. Manchester to Luton too. Get an instant estimate.",
    lead: "Long-distance taxis between Luton and Manchester, the city centre and Manchester Airport, with one driver all the way.",
    miles: 165,
    time: "about three hours",
    via: "the M1, the M6 and the M56 or M60",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Manchester by taxi",
        text: "Manchester is about 165 miles from Luton. We go up the M1 and M6 and into the city on the M56 or M60, depending on where you are going. The drive is about three hours, with a break on the way if you want one.",
      },
      {
        title: "Manchester Airport and the city centre",
        text: "We drive passengers to flights from Manchester Airport, to Piccadilly station, to the universities and hospitals, and to concerts and matches at the AO Arena, Etihad and Old Trafford. Manchester Airport's drop-off charge is shown on your estimate when you choose the airport.",
      },
      {
        title: "Manchester to Luton Airport",
        text: "Flying from Luton but living in the north west? A taxi from Manchester to Luton Airport saves a train change in London with your luggage. We plan the pickup around your check-in time.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Manchester to Luton?",
        a: "About three hours, longer if the M6 is busy. We allow extra time before a flight.",
      },
      {
        q: "Is a taxi to Manchester worth it compared to the train?",
        a: "For one person the train is usually cheaper. For a family or group with luggage, one taxi door to door is often similar in cost and much easier.",
      },
    ],
  },
  {
    slug: "luton-to-maidstone",
    to: "Maidstone",
    short: "Maidstone",
    seoTitle: "Taxi from Luton to Maidstone",
    title: "Taxi from Luton to Maidstone.",
    description:
      "Taxi from Luton to Maidstone in Kent, about 80 miles via the M25 and M20. Maidstone to Luton Airport too, door to door. Get an instant estimate online.",
    lead: "Taxis between Luton and Maidstone in Kent, for Luton Airport flights, family visits and business trips.",
    miles: 80,
    time: "about an hour and a half",
    via: "the M1, the M25 and the M20 (or the M26)",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Maidstone by taxi",
        text: "Maidstone is about 80 miles from Luton. We take the M1 to the M25, go round the east side through the Dartford Crossing and continue on the M20, or use the M26 when that is quicker. The drive takes about an hour and a half.",
      },
      {
        title: "Dartford Crossing charge",
        text: "The quickest route crosses the Thames at Dartford. If your trip uses the crossing, the Dart Charge is added to your quote, so you know the full cost before you travel.",
      },
      {
        title: "Maidstone to Luton Airport",
        text: "Kent has fewer flights from its own airports, so many Maidstone travellers fly from Luton. We collect you at home and take you to the terminal, and bring you back when you land.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Maidstone to Luton Airport?",
        a: "About an hour and a half outside rush hour. The Dartford Crossing can add time, so we plan for it.",
      },
      {
        q: "Do you cover the rest of Kent?",
        a: "Yes, including Canterbury, Dover, Tonbridge and Ashford. Get an estimate for your address.",
      },
    ],
  },
  {
    slug: "luton-to-chichester",
    to: "Chichester",
    short: "Chichester",
    seoTitle: "Taxi from Luton to Chichester",
    title: "Taxi from Luton to Chichester.",
    description:
      "Taxi from Luton to Chichester and Chichester to Luton Airport, about 105 miles via the M25 and A3. Door to door with luggage. Get an instant estimate.",
    lead: "Taxis between Luton and Chichester in West Sussex, including Goodwood events and Luton Airport transfers.",
    miles: 105,
    time: "about two hours",
    via: "the M1, the M25, the A3 and the A286",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Chichester by taxi",
        text: "Chichester is about 105 miles from Luton. We go down the M1 and round the M25 to the A3, then cross the South Downs on the A286 into the city. The trip takes about two hours.",
      },
      {
        title: "Goodwood, the university and the harbour",
        text: "We take visitors to the Festival of Speed, Glorious Goodwood and the Revival, students to the University of Chichester, and families to Bosham and the Witterings. On Goodwood event days we agree a pickup point away from the busiest car parks.",
      },
      {
        title: "Chichester to Luton Airport",
        text: "From Chichester, Luton Airport is a long trip by train with at least one change. A taxi collects you from home and drops you at the terminal, and we track your flight for the return.",
      },
    ],
    faqs: [
      {
        q: "Can you get me from Chichester to Luton Airport for an early flight?",
        a: "Yes. We work through the night; trips between 23:00 and 06:00 use the night rate.",
      },
      {
        q: "Do you drive to Goodwood events?",
        a: "Yes. Book early for event weekends and we agree a drop-off and pickup point.",
      },
    ],
  },
  {
    slug: "luton-to-winchester",
    to: "Winchester",
    short: "Winchester",
    seoTitle: "Taxi from Luton to Winchester",
    title: "Taxi from Luton to Winchester.",
    description:
      "Taxi from Luton to Winchester in Hampshire, about 90 miles via the M25 and M3. Winchester to Luton Airport too, door to door. Get an instant estimate.",
    lead: "Taxis between Luton and Winchester for family visits, the university and Luton Airport flights.",
    miles: 90,
    time: "about an hour and three-quarters",
    via: "the M1, the M25 and the M3",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Winchester by taxi",
        text: "Winchester is about 90 miles from Luton. We take the M1 and M25 and head south west on the M3 to junction 9 or 10. The drive takes about an hour and three-quarters when the M25 is moving.",
      },
      {
        title: "City, college and university",
        text: "We drive families to Winchester College and the University of Winchester at the start and end of term, and visitors to the cathedral, the Christmas market and the hospital. One car with a big boot makes moving a student much simpler.",
      },
      {
        title: "Winchester to Luton Airport",
        text: "Southampton Airport is close to Winchester but has few routes, so many people fly from Luton. A taxi from Winchester to Luton Airport takes you straight to the terminal with no change in London.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Winchester to Luton?",
        a: "About an hour and three-quarters, more in heavy M25 traffic.",
      },
      {
        q: "Can you also go to Southampton?",
        a: "Yes, including the cruise terminals and Southampton Airport. Get an estimate for your exact address.",
      },
    ],
  },
  {
    slug: "luton-to-dover",
    to: "Dover",
    short: "Dover",
    seoTitle: "Taxi from Luton to Dover",
    title: "Taxi from Luton to Dover.",
    description:
      "Taxi from Luton to Dover ferry port and cruise terminal, about 105 miles via the M25 and M20 or M2. Door to door with luggage. Get an instant estimate.",
    lead: "Taxis from Luton to the Port of Dover and Dover cruise terminal, and back again, with room for all your luggage.",
    miles: 105,
    time: "about two hours",
    via: "the M1, the M25 and the M20 or the M2",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Dover by taxi",
        text: "Dover is about 105 miles from Luton. We cross the Thames at Dartford and take the M20 or the M2 and A2 to the port. The drive takes about two hours, and the Dart Charge is added to your quote.",
      },
      {
        title: "Ferries and cruises",
        text: "We drop foot passengers at the Eastern Docks for ferries to Calais and Dunkirk, and cruise passengers at the Dover cruise terminal. Port queues can build up in holiday periods, so we leave extra time for sailings on busy weekends.",
      },
      {
        title: "Dover to Luton",
        text: "Back from a cruise with suitcases? We meet you outside the terminal at the time your ship is due and drive you home to Luton or straight to Luton Airport.",
      },
    ],
    faqs: [
      {
        q: "Can you take me to the Dover cruise terminal?",
        a: "Yes. Tell us your ship and sailing time and we drop you at the right terminal.",
      },
      {
        q: "Do I pay the Dartford Crossing charge?",
        a: "The Dart Charge is added to your quote, so you see the full cost before you book.",
      },
    ],
  },
  {
    slug: "luton-to-swindon",
    to: "Swindon",
    short: "Swindon",
    seoTitle: "Taxi from Luton to Swindon",
    title: "Taxi from Luton to Swindon.",
    description:
      "Taxi from Luton to Swindon and Swindon to Luton Airport, about 85 miles via the M25 and M4. Door to door, day or night. Get an instant estimate online.",
    lead: "Taxis between Luton and Swindon for business trips, family visits and Luton Airport flights.",
    miles: 85,
    time: "about an hour and a half",
    via: "the M1, the M25 and the M4",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Swindon by taxi",
        text: "Swindon is about 85 miles from Luton. We take the M1 and M25 to the M4 and head west to junction 15 or 16. The trip usually takes about an hour and a half.",
      },
      {
        title: "Business and the Designer Outlet",
        text: "Swindon has large employers along the M4 and in the town centre, and we drive staff and visitors between Luton and their offices. Shoppers go to the Designer Outlet in the old railway works, and we can wait or come back for you.",
      },
      {
        title: "Swindon to Luton Airport",
        text: "There is no direct train from Swindon to Luton Airport, so a taxi is often the simplest way to catch a flight. We pick you up at home and track your flight for the return.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Swindon to Luton Airport?",
        a: "About an hour and a half outside rush hour.",
      },
      {
        q: "Do you offer accounts for businesses in Swindon?",
        a: "Yes. A corporate account lets your staff book trips on one monthly invoice.",
      },
    ],
  },
  {
    slug: "luton-to-oxford",
    to: "Oxford",
    short: "Oxford",
    seoTitle: "Taxi from Luton to Oxford",
    title: "Taxi from Luton to Oxford.",
    description:
      "Taxi from Luton or Luton Airport to Oxford, the colleges and the hospitals. About 45 miles cross-country via Aylesbury. Get an instant estimate online.",
    lead: "Taxis between Luton, Luton Airport and Oxford, for students, hospital appointments and visitors, without the long trip by bus or train.",
    miles: 45,
    time: "about an hour and a quarter",
    via: "the A505, Aylesbury and the A418, or the M1 and M40",
    photo: images.longDistance,
    sections: [
      {
        title: "Luton to Oxford by taxi",
        text: "Oxford is about 45 miles from Luton. We usually drive cross-country through Leighton Buzzard or Dunstable and Aylesbury, joining the A418 into Oxford, or use the M25 and M40 when the A-roads are slow. The trip takes about an hour and a quarter.",
      },
      {
        title: "Colleges, the John Radcliffe and the Churchill",
        text: "We take students and parents to the colleges at the start and end of term, and patients and visitors to the John Radcliffe, Churchill and Nuffield Orthopaedic hospitals in Headington. Tell us the college or department and we drop you at the right gate.",
      },
      {
        title: "Luton Airport to Oxford",
        text: "Flying into Luton and staying in Oxford? There is no direct train, so a taxi from Luton Airport to Oxford is the quickest way. We track your flight and meet you when you land.",
      },
    ],
    faqs: [
      {
        q: "How long is a taxi from Luton Airport to Oxford?",
        a: "About an hour and a quarter, a little more at busy times around Aylesbury and the Oxford ring road.",
      },
      {
        q: "Can you take me to a hospital appointment in Oxford and wait?",
        a: "Yes. Book a return, and we either wait or come back for you at an agreed time.",
      },
    ],
  },
];

export const getRoute = (slug: string): TaxiRoute | undefined => routes.find((r) => r.slug === slug);

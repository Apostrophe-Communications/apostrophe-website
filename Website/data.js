/* ============================================================
   APOSTROPHE: SITE CONTENT
   Everything on the site that changes (projects, awards,
   testimonials, partners, contact) lives in this one file.
   - To add a project: copy one object in `projects` and edit it.
   - To use a real photo: put it in work/ as .webp (plus a -sm.webp
     800px copy) and set `image: "work/<file>.webp"`.
   - A project can carry a sideways photo slider: a `slider` with a `title`
     and a list of `items`, each with `src` and `alt` (see Apala).
   - `contact.googleForm`: the Google Form that collects enquiries
     (`action` = its formResponse URL, `fields` = each question's
     entry.NNN id). Empty = the form opens the visitor's email app.
   ============================================================ */
window.APOS = {
 "stats": [
  {
   "value": 9,
   "suffix": "+",
   "label": "Years of experience"
  },
  {
   "value": 250,
   "suffix": "+",
   "label": "Premium Indian & global brands"
  },
  {
   "value": 18,
   "suffix": "+",
   "label": "Cities with campaigns"
  },
  {
   "value": 90,
   "suffix": "+",
   "label": "Affiliates across India"
  }
 ],
 "services": [
  "Brand Strategy",
  "New Age PR",
  "Traditional PR",
  "Influencer & Creator Partnerships",
  "UGC Creator Partnerships",
  "Brand Collaborations",
  "Event Curation & Management",
  "Sponsorship Opportunities",
  "PR Seeding Campaigns",
  "IP Curation",
  "Celebrity Associations",
  "Crisis Management",
  "Reputation Management"
 ],
 "categories": [
  {
   "id": "luxury",
   "name": "Luxury Retail"
  },
  {
   "id": "fashion",
   "name": "Fashion & Lifestyle"
  },
  {
   "id": "interiors",
   "name": "Interiors & Living"
  },
  {
   "id": "dining",
   "name": "Dining & Hospitality"
  }
 ],
 "topBrands": [
  {
   "name": "BVLGARI",
   "logo": "logos/bvlgari.webp",
   "w": 720,
   "h": 78,
   "slug": "bvlgari-jwc"
  },
  {
   "name": "Chopard",
   "logo": "logos/chopard.webp",
   "w": 503,
   "h": 180,
   "slug": "chopard-jwc"
  },
  {
   "name": "Omega",
   "logo": "logos/omega.webp",
   "w": 370,
   "h": 180,
   "slug": "omega-ethos"
  },
  {
   "name": "TAG Heuer",
   "logo": "logos/tag-heuer.webp",
   "w": 297,
   "h": 180
  },
  {
   "name": "Rado",
   "logo": "logos/rado.webp",
   "w": 569,
   "h": 180,
   "slug": "rado"
  },
  {
   "name": "Tiffany & Co.",
   "logo": "logos/tiffany-and-co.webp",
   "w": 720,
   "h": 93
  },
  {
   "name": "Versace",
   "logo": "logos/versace.webp",
   "w": 329,
   "h": 180
  },
  {
   "name": "Ferragamo",
   "logo": "logos/ferragamo.webp",
   "w": 720,
   "h": 86
  },
  {
   "name": "Bally",
   "logo": "logos/bally.webp",
   "w": 269,
   "h": 180,
   "slug": "bally"
  },
  {
   "name": "Paul Smith",
   "logo": "logos/paul-smith.webp",
   "w": 720,
   "h": 144,
   "slug": "paul-smith"
  },
  {
   "name": "Brooks Brothers",
   "logo": "logos/brooks-brothers.webp",
   "w": 452,
   "h": 180
  },
  {
   "name": "Tarun Tahiliani",
   "logo": "logos/tarun-tahiliani-v2.webp",
   "w": 720,
   "h": 68,
   "slug": "tarun-tahiliani"
  },
  {
   "name": "Abraham & Thakore",
   "logo": "logos/abraham-and-thakore.webp",
   "w": 635,
   "h": 180,
   "slug": "abraham-thakore"
  },
  {
   "name": "Bath & Body Works",
   "logo": "logos/bath-and-body-works.webp",
   "w": 215,
   "h": 180,
   "slug": "bath-body-works"
  },
  {
   "name": "Benefit Cosmetics",
   "logo": "logos/benefit-cosmetics.webp",
   "w": 550,
   "h": 180
  },
  {
   "name": "Diesel",
   "logo": "logos/diesel.webp",
   "w": 472,
   "h": 180
  },
  {
   "name": "GANT",
   "logo": "logos/gant.webp",
   "w": 352,
   "h": 180
  },
  {
   "name": "Superdry",
   "logo": "logos/superdry.webp",
   "w": 671,
   "h": 180
  },
  {
   "name": "Lladró",
   "logo": "logos/lladro.webp",
   "w": 635,
   "h": 180,
   "slug": "lladro"
  },
  {
   "name": "West Elm",
   "logo": "logos/west-elm.webp",
   "w": 720,
   "h": 121
  },
  {
   "name": "Pottery Barn Kids",
   "logo": "logos/pottery-barn-kids.webp",
   "w": 471,
   "h": 180
  },
  {
   "name": "Farzi Café",
   "logo": "logos/farzi-cafe.webp",
   "w": 425,
   "h": 180
  },
  {
   "name": "Nando’s",
   "logo": "logos/nando-s.webp",
   "w": 560,
   "h": 180
  },
  {
   "name": "Hamleys",
   "logo": "logos/hamleys.webp",
   "w": 338,
   "h": 180
  }
 ],
 "featured": [
  "bvlgari-jwc",
  "rado",
  "tasva",
  "tarun-tahiliani",
  "lladro",
  "bath-body-works",
  "apala"
 ],
 "projects": [
  {
   "slug": "bvlgari-jwc",
   "title": "BVLGARI × Johnson Watch Co.",
   "subtitle": "Octo Finissimo Saga showcase, New Delhi",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Media & Storytelling"
   ],
   "image": "work/bvlgari-jwc-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Bvlgari, in partnership with Johnson Watch Co., brought its world-record Octo Finissimo Saga Collection and High Jewellery Watches to New Delhi for an exclusive showcase. The occasion called for an experience that matched the rarity and prestige of the collection, while bringing together the right community of luxury consumers and collectors."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To curate a high-value guest experience that placed the collection in front of key customers, collectors and buyers, while ensuring every element of the event reflected the exclusivity and sophistication associated with Bvlgari."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe led the guest strategy and event experience, identifying and inviting a carefully curated audience of high-value customers and prospective buyers. We managed guest outreach and RSVPs while working closely with Johnson Watch Co. to ensure a seamless flow throughout the event."
     },
     {
      "t": "p",
      "v": "From the guest journey to on-ground coordination, our role was focused on creating an environment where the collection could take centre stage, allowing the craftsmanship, innovation and world-record design of the Octo Finissimo Saga to speak for itself."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The showcase brought together a curated audience of luxury consumers and buyers for an exclusive encounter with Bvlgari's exceptional timepieces and High Jewellery Watches, strengthening the brand's engagement with the Delhi luxury community and reinforcing Johnson Watch Co.'s positioning as a destination for exceptional horology."
     }
    ]
   },
   "gallery": [
    "work/bvlgari-jwc-2.webp"
   ],
   "sticker": "stickers/bvlgari-jwc.webp",
   "sw": 359,
   "sh": 39,
   "badge": false,
   "sd": 0.184
  },
  {
   "slug": "rado",
   "title": "Rado",
   "subtitle": "40 years of ceramic watchmaking",
   "category": "luxury",
   "tags": [
    "Media & Storytelling",
    "Digital Influence"
   ],
   "image": "work/rado-1.webp",
   "highlights": [
    {
     "value": "40",
     "label": "Years of ceramic, amplified",
     "prefix": "",
     "suffix": ""
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "RADO's 40-year legacy of ceramic watchmaking marked a significant milestone for the brand, amplified by the announcement of Smriti Mandhana as its Friend of the Brand. The moment brought together RADO's heritage in high-performance materials with one of India's most recognisable sporting voices."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To build strong, high-quality visibility around the partnership and the 40-year ceramic watchmaking milestone, while positioning the announcement at the intersection of luxury, watchmaking, sport and contemporary culture."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe delivered an integrated PR and digital amplification campaign spanning luxury, lifestyle, sports and business media."
     },
     {
      "t": "p",
      "v": "We led end-to-end media relations, editorial outreach, interview opportunities, feature stories and press communication, developing and distributing the press narrative alongside official imagery and video assets. The campaign was structured to ensure consistency across every touchpoint while giving different media categories a relevant entry point into the story."
     },
     {
      "t": "p",
      "v": "The digital layer extended the announcement beyond traditional media through strategic content seeding across paparazzi pages, sports platforms and relevant community channels, creating additional visibility around the partnership and driving real-time conversations."
     },
     {
      "t": "p",
      "v": "A live coverage dossier and reporting dashboard ran alongside the campaign, giving the RADO team a clear view of media traction, live conversations and upcoming opportunities throughout the campaign."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The campaign created multi-platform visibility for RADO's 40-year ceramic watchmaking legacy and its association with Smriti Mandhana, extending the announcement across luxury, lifestyle, sports and business audiences."
     },
     {
      "t": "p",
      "v": "By combining earned media with targeted digital amplification, Apostrophe helped turn a brand announcement into a broader cultural conversation around RADO's heritage, innovation and contemporary relevance."
     }
    ]
   },
   "gallery": [
    "work/rado-2.webp",
    "work/rado-3.webp",
    "work/rado-4.webp"
   ],
   "sticker": "stickers/rado.webp",
   "sw": 520,
   "sh": 165,
   "badge": false,
   "sd": 0.384
  },
  {
   "slug": "tasva",
   "title": "TASVA by Tarun Tahiliani",
   "subtitle": "Baraat, Hyderabad & Lakmé Fashion Week",
   "category": "fashion",
   "tags": [
    "Celebrity Relations",
    "Experiences & Activations"
   ],
   "image": "work/tasva-e1.webp",
   "highlights": [
    {
     "value": "63.5",
     "label": "EMV, Baraat by TASVA",
     "prefix": "₹",
     "suffix": "Cr"
    },
    {
     "value": "39.1",
     "label": "EMV, Hyderabad launch",
     "prefix": "₹",
     "suffix": "Cr"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe has partnered with TASVA across multiple high-visibility fashion and retail moments, supporting the brand's evolution through standalone fashion showcases, celebrity-led events, store launches and Lakmé Fashion Week appearances."
     },
     {
      "t": "p",
      "v": "The mandate has consistently focused on bringing together fashion, celebrity, media, influencers and culturally relevant social communities to create visibility around TASVA's contemporary interpretation of Indian occasionwear."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To establish TASVA as a prominent contemporary Indian occasionwear brand, generate national and regional visibility around key brand moments, and use high-profile personalities, fashion platforms and social communities to create sustained conversation and cultural relevance."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe has led communications and on-ground amplification across multiple TASVA initiatives, including Baraat by TASVA, the Hyderabad store launch and TASVA's Lakmé Fashion Week debut."
     },
     {
      "t": "h",
      "v": "Baraat by TASVA: TASVA's First-Ever Standalone Show"
     },
     {
      "t": "p",
      "v": "Apostrophe supported TASVA's first-ever standalone show, Baraat by TASVA, creating a fashion-first moment around the brand's wedding and festive proposition."
     },
     {
      "t": "p",
      "v": "The mandate included exclusive national and regional media interactions with Ranbir Kapoor and Tarun Tahiliani, facilitating interviews with both personalities, closing personalities to walk the runway, and onboarding and dressing influencers for the event."
     },
     {
      "t": "p",
      "v": "Apostrophe also activated community pages, wedding pages, fan pages and paparazzi platforms, alongside model and influencer collaborations, to extend the show's visibility beyond the physical event. The guest and media strategy secured CAT-A coverage across fashion, lifestyle and entertainment media, supported by on-ground event coordination."
     },
     {
      "t": "p",
      "v": "Key personalities and collaborators associated with the event included Ranbir Kapoor, Tarun Tahiliani, Manav Chhabra, Unnati Malharkar, Apoorva aka The Rebel Kid, Anubhav Singh Bassi and Suvir Saran."
     },
     {
      "t": "p",
      "v": "The event generated an EMV of ₹63.5 Cr, derived from the compilation of paid and earned media."
     },
     {
      "t": "h",
      "v": "TASVA Hyderabad Store Launch"
     },
     {
      "t": "p",
      "v": "For TASVA's Himayath Nagar store launch in Hyderabad, Apostrophe created a regional fashion moment around a celebrity-led “Baraat”, featuring Naga Chaitanya, alongside Tarun Tahiliani and brand head Ashish Mukul."
     },
     {
      "t": "p",
      "v": "Apostrophe managed guest-listing, exclusive national and regional media interactions, influencer dressing, community and wedding-page activations, paparazzi outreach, alcohol sponsorship and on-ground event coordination."
     },
     {
      "t": "p",
      "v": "The launch generated significant buzz across social and community platforms, with extensive paparazzi and media coverage positioning the store opening as a notable fashion event within Hyderabad's social circuit."
     },
     {
      "t": "p",
      "v": "The event generated an EMV of ₹39.1 Cr, derived from paid and earned media."
     },
     {
      "t": "h",
      "v": "TASVA × Lakmé Fashion Week 2023"
     },
     {
      "t": "p",
      "v": "Apostrophe supported TASVA's debut at Lakmé Fashion Week 2023, managing the celebrity and influencer ecosystem around the show."
     },
     {
      "t": "p",
      "v": "The agency onboarded celebrity and influencer faces to participate in the walk, managed end-to-end coordination, and negotiated and onboarded Vijay Varma as the showstopper."
     },
     {
      "t": "p",
      "v": "Apostrophe also facilitated media interviews with Tarun Tahiliani and Vijay Varma, managed media and influencer attendance and seating, coordinated event requirements, and led media coverage and tracking. Visual content creation further extended the show's impact beyond the runway."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "Across these initiatives, Apostrophe helped TASVA turn key brand moments into high-visibility cultural and fashion occasions, combining celebrity influence with editorial media, influencer advocacy and targeted social amplification."
     },
     {
      "t": "p",
      "v": "The work generated substantial earned and paid media visibility, including ₹63.5 Cr EMV for Baraat by TASVA and ₹39.1 Cr EMV for the Hyderabad store launch, while TASVA's Fashion Week debut established the brand within the national fashion calendar with Vijay Varma as showstopper."
     },
     {
      "t": "p",
      "v": "The continued engagement across multiple TASVA initiatives reflects Apostrophe's ability to build long-term brand momentum rather than isolated event visibility, connecting fashion, celebrity, media and community ecosystems around the brand."
     }
    ]
   },
   "gallery": [
    "work/tasva-3.webp",
    "work/tasva-e2.webp",
    "work/tasva-e3.webp",
    "work/tasva-e4.webp",
    "work/tasva-e5.webp",
    "work/tasva-e6.webp"
   ],
   "sticker": "stickers/tasva.webp",
   "sw": 491,
   "sh": 94,
   "badge": false,
   "sd": 0.299
  },
  {
   "slug": "tarun-tahiliani",
   "title": "Tarun Tahiliani",
   "subtitle": "A long-term luxury narrative",
   "category": "luxury",
   "tags": [
    "Celebrity Relations",
    "Fashion & Design Culture"
   ],
   "image": "work/tarun-tahiliani-1.webp",
   "highlights": [
    {
     "value": "25",
     "label": "Celebrity placements in six months",
     "prefix": "",
     "suffix": ""
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe has been a long-term communications partner for Tarun Tahiliani, shaping the designer's luxury narrative across editorial, celebrity, campaign and Fashion Week touchpoints. The partnership has focused on building sustained visibility for the designer while strengthening his relevance across India's fashion and luxury ecosystem."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To consistently position Tarun Tahiliani at the intersection of Indian luxury, contemporary couture and cultural relevance, while building strong editorial relationships, increasing celebrity visibility and creating sustained momentum around key collections and Fashion Week moments."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe has led an integrated communications mandate spanning media relations, celebrity sourcing, editorial dressing, brand positioning, Fashion Week PR and campaign coverage."
     },
     {
      "t": "p",
      "v": "A strategic celebrity dressing programme delivered 20–25 celebrity placements within six months, creating repeated visibility for Tarun Tahiliani across high-profile fashion and entertainment audiences. Celebrity sourcing included Bhumi Pednekar, Sobhita Dhulipala, Kiara Advani, Janhvi Kapoor, Karisma Kapoor and Sara Ali Khan, among others."
     },
     {
      "t": "p",
      "v": "The agency also drove CAT-A influencer collaborations, using relevant fashion voices to extend the designer's collections and brand narrative beyond traditional editorial media."
     },
     {
      "t": "p",
      "v": "For FDCI x Lakmé Fashion Week, Apostrophe managed end-to-end press and campaign communications, creating visibility around the designer's participation and ensuring coordinated coverage across fashion, lifestyle and culture media."
     },
     {
      "t": "p",
      "v": "A structured editorial outreach programme was also implemented to build stronger and more consistent relationships with leading fashion publications, including Vogue India, ELLE India, Mint Lounge and Brides Today, alongside other key fashion and luxury titles."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The long-term partnership has strengthened Tarun Tahiliani's visibility across fashion, luxury, celebrity and editorial ecosystems, with sustained celebrity dressing, influencer engagement and Fashion Week coverage contributing to greater desirability and cultural relevance."
     },
     {
      "t": "p",
      "v": "The combination of 20–25 celebrity dressing wins in six months, CAT-A influencer associations and strategic Fashion Week PR has helped maintain a consistent luxury narrative around the designer while deepening relationships with India's leading fashion media."
     }
    ]
   },
   "gallery": [
    "work/tarun-tahiliani-2.webp",
    "work/tarun-tahiliani-3.webp",
    "work/tarun-tahiliani-4.webp",
    "work/tarun-tahiliani-5.webp",
    "work/tarun-tahiliani-6.webp"
   ],
   "sticker": "stickers/tarun-tahiliani-v2.webp",
   "sw": 520,
   "sh": 197,
   "badge": false,
   "sd": 0.127
  },
  {
   "slug": "lladro",
   "title": "Lladró",
   "subtitle": "India Uncovered at India Design",
   "category": "interiors",
   "tags": [
    "Fashion & Design Culture",
    "Strategic Collaborations"
   ],
   "image": "work/lladro-e1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with Lladró around its participation at India Design, creating a multi-layered communications programme to introduce the brand's luxury design philosophy, artistic heritage and craftsmanship to India's influential design, architecture and lifestyle audiences."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To maximise Lladró's visibility around India Design, strengthen its credibility within the Indian design ecosystem, and demonstrate the versatility of its pieces through meaningful engagement with architects, interior designers, influencers and design-focused audiences."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe built an integrated programme around India Design and AD associations, guest-listing, influencer engagement, architect collaborations and curated content creation, anchored by the Lladró India Uncovered campaign."
     },
     {
      "t": "p",
      "v": "To generate pre-event anticipation, Apostrophe collaborated with influential design and lifestyle voices including Navneet Randhawa, Bahaar Rohatgi and Ridhi Khosla Jalan, using the India Uncovered narrative to create social media buzz ahead of the event."
     },
     {
      "t": "p",
      "v": "The agency also facilitated collaborations with leading architects including Ajay Arya, Huzefa Rangwala, Jasem Pirani of MuseLAB and Karan Desai, strengthening Lladró's relationships within India's professional design community and reinforcing its credibility within the architecture and interiors ecosystem."
     },
     {
      "t": "p",
      "v": "Three interior designers were further engaged to place Lladró products within homes across different aesthetics, demographics and locations, demonstrating the versatility of the pieces and how they could integrate into varied interior environments."
     },
     {
      "t": "p",
      "v": "Apostrophe also managed guest-listing for the brand's India Design presence and facilitated influencer content generation at the booth, extending the physical showcase into digital conversations."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The programme created visibility for Lladró across design, architecture, interiors, influencer and lifestyle communities, while positioning the brand within the larger conversation around contemporary Indian design."
     },
     {
      "t": "p",
      "v": "Through a combination of premium event associations, influential design voices, architect partnerships and real-world product placements, Apostrophe helped communicate Lladró's timeless craftsmanship, artistic legacy and versatility to a broader and highly relevant audience."
     }
    ]
   },
   "gallery": [
    "work/lladro-3.webp",
    "work/lladro-4.webp",
    "work/lladro-5.webp",
    "work/lladro-e2.webp",
    "work/lladro-e3.webp",
    "work/lladro-e4.webp"
   ],
   "sticker": "stickers/lladro.webp",
   "sw": 201,
   "sh": 57,
   "badge": false,
   "sd": 0.257
  },
  {
   "slug": "bath-body-works",
   "title": "Bath & Body Works",
   "subtitle": "Disney Collection launch & always-on creator campaigns",
   "category": "fashion",
   "tags": [
    "Influencer Relations",
    "Experiences & Activations",
    "Media & Storytelling",
    "Retail & Store Launches"
   ],
   "image": "work/bath-body-works-e1.webp",
   "highlights": [
    {
     "value": "9",
     "label": "Stores in the Disney Collection launch",
     "prefix": "",
     "suffix": "+"
    },
    {
     "value": "4.7",
     "label": "Combined following, Disney creator campaign",
     "prefix": "",
     "suffix": "M"
    },
    {
     "value": "800",
     "label": "Reel views, Disney creator campaign",
     "prefix": "",
     "suffix": "K+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Bath & Body Works is a retainer partner. Apostrophe owns the brand's influencer strategy in India end to end, alongside media relations, store launch events and campaign strategy, across collection drops from Touch of Gold and Closer to the Bath & Body Works × Disney Princess Collection."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To make influencer marketing a consistent, always-on growth lever for Bath & Body Works across India: building anticipation ahead of every major collection drop, amplifying launch events in real time and driving its key sale periods."
     },
     {
      "t": "p",
      "v": "For the Disney Princess Collection, the brief was a launch that felt playful yet premium, brought the right creators and editors into the stores, and turned launch-day buzz into sales."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe builds nationwide creator campaigns around every major collection drop, including Touch of Gold, Closer and the ongoing Disney collection, driving pre-launch anticipation and real-time event amplification. The influencer engine spans multiple cities and runs alongside dedicated launch events."
     },
     {
      "t": "p",
      "v": "Creator activations were also extended to drive the Semi-Annual Sale and the Summer End of Season Sale."
     },
     {
      "t": "h",
      "v": "Bath & Body Works × Disney Collection"
     },
     {
      "t": "p",
      "v": "Apostrophe led the India launch of the Disney Princess Collection across 9+ stores, including Delhi, Mumbai, Ahmedabad and Hyderabad. Each launch was built as a playful but premium in-store experience, with Disney-themed décor, product discovery zones and interactive moments made to be shared."
     },
     {
      "t": "list",
      "label": "The launch brought together",
      "v": [
       "Launch events at DLF Promenade, DLF Mall of India and Ambience Mall Gurgaon, each with a guestlister bringing in a curated circle of creators and tastemakers",
       "160+ guests sharing the Delhi NCR launches on their stories, with editors from Cosmopolitan, HELLO! and India Today in attendance",
       "City community pages including So Delhi, Noida Beyond and What's Up Gurgaon",
       "A creator campaign with 9 influencers, including Smriti Khanna, Deeksha Mishra, Niki Mehra and Natasha Luthra, through store visits in Delhi, Mumbai, Hyderabad and Pune and home shoots",
       "Media outreach that placed the collection in HELLO! India, ELLE India, Luxurious by MM and Local Samosa"
      ]
     },
     {
      "t": "h",
      "v": "Collection Launch Event"
     },
     {
      "t": "list",
      "label": "Apostrophe's role included",
      "v": [
       "End-to-end launch execution, with two guestlisters onboarded and on-ground management",
       "Experiential and décor: décor and F&B curation, a charm station experience and mall pop-up execution",
       "Media and PR: aligned Global VP interactions, press release dissemination, media invites and gifting, and post-event coverage",
       "Digital amplification: influencer campaign management, digital storytelling and visibility strategy"
      ]
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The Disney Collection sold from day one. On launch day it made up 21% of sales at DLF Promenade, 19.8% at DLF Mall of India and 16% at Ambience Mall Gurgaon."
     },
     {
      "t": "p",
      "v": "The creator campaign reached a combined following of 4.7M, and its reels drew more than 800K views, with Deeksha Mishra's reel alone crossing 3 lakh. Features in HELLO! India, ELLE India, Luxurious by MM and Local Samosa added ₹1.5M in PR value within three weeks of launch."
     },
     {
      "t": "p",
      "v": "For the End of Season Sale, Apostrophe delivered massive-scale campaigns within short timelines and limited budgets, proving the efficiency and agility of the influencer engine."
     },
     {
      "t": "p",
      "v": "Influencer marketing is now a consistent, always-on growth lever for Bath & Body Works across India."
     }
    ]
   },
   "gallery": [
    "work/bath-body-works-3.webp",
    "work/bath-body-works-4.webp",
    "work/bath-body-works-5.webp",
    "work/bath-body-works-6.webp",
    "work/bath-body-works-7.webp",
    "work/bath-body-works-8.webp",
    "work/bath-body-works-9.webp",
    "work/bath-body-works-10.webp",
    "work/bath-body-works-11.webp",
    "work/bath-body-works-12.webp",
    "work/bath-body-works-13.webp",
    "work/bath-body-works-14.webp"
   ],
   "sticker": "stickers/bath-body-works.webp",
   "sw": 482,
   "sh": 404,
   "badge": false,
   "sd": 0.255,
   "slider": {
    "title": "Influencer Collaborations",
    "ratio": "9 / 16",
    "items": [
     {
      "src": "work/bath-body-works-c1.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c2.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c3.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c4.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c5.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c6.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c7.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c8.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c9.webp",
      "alt": "Creator content for Bath & Body Works"
     },
     {
      "src": "work/bath-body-works-c10.webp",
      "alt": "Creator content for Bath & Body Works"
     }
    ]
   }
  },
  {
   "slug": "apala",
   "title": "Apala",
   "subtitle": "Store launch",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Influencer Relations"
   ],
   "image": "work/apala-2.webp",
   "highlights": [],
   "placeholder": true,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     },
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ]
   },
   "gallery": [
    "work/apala-4.webp",
    "work/apala-5.webp",
    "work/apala-6.webp",
    "work/apala-e1.webp",
    "work/apala-e2.webp",
    "work/apala-e3.webp",
    "work/apala-e4.webp",
    "work/apala-e5.webp",
    "work/apala-e6.webp"
   ],
   "sticker": "stickers/apala-v2.webp",
   "sw": 441,
   "sh": 214,
   "badge": false,
   "sd": 0.171,
   "slider": {
    "title": "Celebrity Features",
    "items": [
     {
      "src": "work/apala-c2.webp",
      "alt": "Rashmika Mandanna in Apala"
     },
     {
      "src": "work/apala-c3.webp",
      "alt": "Diya Joukani in Apala"
     },
     {
      "src": "work/apala-c4.webp",
      "alt": "Ananya Pandey in Apala"
     },
     {
      "src": "work/apala-c5.webp",
      "alt": "Yuvraj Virasvat Pal in Apala"
     },
     {
      "src": "work/apala-c6.webp",
      "alt": "Mithali Raj in Apala"
     },
     {
      "src": "work/apala-c7.webp",
      "alt": "Tarini Manchanda in Apala"
     },
     {
      "src": "work/apala-c8.webp",
      "alt": "Sakshi Sindhwani in Apala"
     }
    ],
    "ratio": "4 / 5"
   },
   "titleLogo": {
    "src": "logos/apala-hero.webp",
    "w": 882,
    "h": 428
   }
  },
  {
   "slug": "chopard-jwc",
   "title": "Chopard × Johnson Watch Co.",
   "subtitle": "L.U.C collection launch",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Strategic Collaborations"
   ],
   "image": "work/chopard-jwc-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Chopard, in association with Johnson Watch Co., launched its L.U.C collection in New Delhi, bringing its exceptional watchmaking craftsmanship to an audience of discerning collectors, luxury consumers and horology enthusiasts. The launch required an experience that could communicate the sophistication of the collection while creating a genuinely engaging setting for the watch community."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To design and execute an immersive, luxury-led launch experience that brought together the right mix of media, influencers, collectors and watch enthusiasts, while creating a distinctive narrative around the craftsmanship and character of the L.U.C collection."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe served as PR and Event Partner, managing the launch from concept through execution."
     },
     {
      "t": "p",
      "v": "We led venue identification, event setup, logistics, décor, menu curation and guest invitations, bringing together a carefully selected audience of media, influencers, luxury consumers and watch enthusiasts. We also facilitated the collaboration with the J9 Watch Collectors community, creating a more authentic connection with the horology ecosystem."
     },
     {
      "t": "p",
      "v": "To give the collection a more experiential narrative, we brought watch enthusiast and sommelier Magandeep Singh into the experience for a curated whiskey-pairing session. Each L.U.C timepiece was paired with a complementary malt, using the language of taste, craftsmanship and detail to bring the character of the watches to life."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The launch transformed a traditional collection showcase into a multi-sensory experience rooted in horology, craftsmanship and luxury culture."
     },
     {
      "t": "p",
      "v": "The combination of a highly curated guest list, collector-community engagement and the whiskey-pairing experience created a more meaningful setting for the L.U.C collection, while strengthening Chopard and Johnson Watch Co.'s engagement with Delhi's luxury and watch enthusiast community."
     }
    ]
   },
   "gallery": [
    "work/chopard-jwc-e1.webp"
   ],
   "sticker": "stickers/chopard-jwc.webp",
   "sw": 520,
   "sh": 186,
   "badge": false,
   "sd": 0.138
  },
  {
   "slug": "omega-ethos",
   "title": "Omega × Ethos Watch Co.",
   "subtitle": "An exclusive SIS activation, Ludhiana",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Media & Storytelling"
   ],
   "image": "work/omega-ethos-e1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Omega, in association with Ethos Watch Co., brought its luxury watchmaking experience to Ludhiana through an exclusive SIS-led activation. The occasion called for a carefully curated experience that could engage the city's luxury consumers, watch enthusiasts and relevant media and influencer community."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To create and execute a seamless, premium launch experience that brought Omega closer to Ludhiana's luxury audience, while ensuring the right mix of media, influencers, watch enthusiasts and high-value guests."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe served as PR & Event Partner, managing the event across guest curation, logistics and on-ground execution."
     },
     {
      "t": "p",
      "v": "We handled venue identification, event setup, décor, menu selection and cost coordination, while curating and inviting relevant media, influencers and watch enthusiasts. A dedicated guest-lister was also brought on board to strengthen the quality and relevance of the audience."
     },
     {
      "t": "p",
      "v": "From the initial planning through on-ground execution, Apostrophe managed the multiple moving parts of the experience to ensure a smooth, considered and brand-aligned event journey."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The activation created a focused platform for Omega and Ethos Watch Co. to engage Ludhiana's luxury and horology community, bringing together relevant audiences in an experience designed around the stature of the brand."
     },
     {
      "t": "p",
      "v": "The seamless integration of PR, guest curation and event execution enabled Omega to extend its presence beyond the retail environment and create a more personal connection with its local luxury consumer base."
     }
    ]
   },
   "gallery": [],
   "sticker": "stickers/omega-ethos.webp",
   "sw": 499,
   "sh": 243,
   "badge": false,
   "sd": 0.187
  },
  {
   "slug": "mrunalini-rao",
   "title": "Mrunalini Rao",
   "subtitle": "Hastakala: ten years of craft",
   "category": "luxury",
   "tags": [
    "Media & Storytelling",
    "Celebrity Relations"
   ],
   "image": "work/mrunalini-rao-2.webp",
   "highlights": [
    {
     "value": "13",
     "label": "Reach",
     "prefix": "",
     "suffix": "M+"
    },
    {
     "value": "9.6",
     "label": "PR value",
     "prefix": "₹",
     "suffix": "M+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Mrunalini Rao has built a distinctive space in contemporary Indian luxury, rooted in craft, couture and modern design. Apostrophe has been the communications partner behind the brand's growing national visibility, supporting key milestones from the Ensemble store launch and 10th anniversary celebrations to ongoing media and celebrity initiatives."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To establish Mrunalini Rao as a distinctive voice in contemporary Indian luxury and craft, while building sustained visibility across fashion, lifestyle and luxury media and strengthening the brand's presence among influential cultural and celebrity circles."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe built an integrated communications programme spanning media relations, celebrity dressing, brand positioning, store launch PR and anniversary events."
     },
     {
      "t": "p",
      "v": "We developed sustained relationships with leading fashion, lifestyle and luxury publications including Vogue India, Harper's Bazaar India, ELLE, Bazaar, Lifestyle Asia and Luxebook, creating consistent editorial opportunities around the brand, its collections and its larger design philosophy."
     },
     {
      "t": "p",
      "v": "For the 'Hastakala' 10th anniversary showcase at Ensemble, Mumbai, Apostrophe led targeted editorial outreach to build anticipation and secure post-event coverage. Alongside media, our celebrity dressing programme connected the brand with relevant Bollywood and arts personalities, extending its visibility beyond traditional fashion audiences."
     },
     {
      "t": "p",
      "v": "The approach was designed to make Mrunalini Rao the story, not simply the collection, building recognition around her design voice, craftsmanship and place within India's evolving luxury landscape."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The communications programme delivered 13M+ reach and ₹9.6M+ in PR value, with extensive coverage around the brand's 10th anniversary showcase across leading fashion and luxury publications."
     },
     {
      "t": "p",
      "v": "More importantly, the sustained media and celebrity strategy helped strengthen Mrunalini Rao's editorial presence, luxury positioning and recognition as a contemporary Indian craft voice, creating visibility that extended beyond individual launches and into the broader fashion conversation."
     }
    ]
   },
   "gallery": [
    "work/mrunalini-rao-5.webp",
    "work/mrunalini-rao-6.webp",
    "work/mrunalini-rao-7.webp",
    "work/mrunalini-rao-e1.webp"
   ],
   "sticker": "stickers/mrunalini-rao.webp",
   "sw": 348,
   "sh": 46,
   "badge": false,
   "sd": 0.228
  },
  {
   "slug": "abraham-thakore",
   "title": "Abraham & Thakore",
   "subtitle": "Flagships, Fashion Week & Abraham & Thakore Home",
   "category": "luxury",
   "tags": [
    "Media & Storytelling",
    "Fashion & Design Culture"
   ],
   "image": "work/abraham-thakore-e1.webp",
   "highlights": [
    {
     "value": "19.2",
     "label": "Reach",
     "prefix": "",
     "suffix": "M+"
    },
    {
     "value": "14.6",
     "label": "PR value",
     "prefix": "₹",
     "suffix": "M+"
    },
    {
     "value": "20",
     "label": "Pieces of Home coverage",
     "prefix": "",
     "suffix": "+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "h",
      "v": "The Label"
     },
     {
      "t": "p",
      "v": "Abraham & Thakore occupies a distinctive space in Indian fashion, bringing together traditional Indian craft, contemporary design and a strong point of view on modern luxury. Apostrophe has supported the brand across key retail milestones, collection launches, founder profiling and Fashion Week communications."
     },
     {
      "t": "h",
      "v": "Abraham & Thakore Home"
     },
     {
      "t": "p",
      "v": "Apostrophe partnered with Abraham & Thakore Home to establish the home offering as a natural extension of the designers' established fashion identity, bringing their distinctive design language into the luxury interiors and lifestyle space."
     }
    ],
    "objective": [
     {
      "t": "h",
      "v": "The Label"
     },
     {
      "t": "p",
      "v": "To strengthen Abraham & Thakore’s visibility and reinforce its position as one of India’s leading contemporary designer labels, while creating high-impact moments around its flagship launches and translating the brand’s design legacy into broader fashion and cultural conversations."
     },
     {
      "t": "h",
      "v": "Abraham & Thakore Home"
     },
     {
      "t": "p",
      "v": "To build a strong luxury positioning for Abraham & Thakore Home, leverage the equity of the existing fashion brand, and introduce the new offering to influential architecture, interiors, lifestyle and luxury audiences through credible editorial storytelling."
     }
    ],
    "solution": [
     {
      "t": "h",
      "v": "The Label"
     },
     {
      "t": "p",
      "v": "Apostrophe developed an integrated communications programme spanning media relations, influencer engagement, founder profiling, retail launches and Fashion Week amplification."
     },
     {
      "t": "p",
      "v": "For the Hyderabad flagship launch, we supported a high-profile multi-designer showcase alongside Rahul Mishra and Satya Paul, bringing together celebrities, influencers, HNIs and key members of Hyderabad’s social circuit. A curated presentation of archival Abraham & Thakore pieces added a strong storytelling layer to the event, connecting the new retail presence with the brand’s design legacy."
     },
     {
      "t": "p",
      "v": "For the Defence Colony flagship, Apostrophe built a curated launch experience around the brand’s fashion, home and lifestyle offering, bringing together media, influencers, HNIs and industry leaders. Strategic outreach before and around the launch helped extend the event beyond the physical experience and into editorial and digital conversations."
     },
     {
      "t": "p",
      "v": "Alongside launches, we maintained a consistent media programme around collection launches, founder stories and the brand’s participation at FDCI x Lakmé Fashion Week, securing visibility across Elle India, Vogue India, Hello! India and The Voice of Fashion."
     },
     {
      "t": "h",
      "v": "Abraham & Thakore Home"
     },
     {
      "t": "p",
      "v": "Apostrophe developed a focused traditional PR programme centred on editorial outreach, designer interactions and strategic media relationship building."
     },
     {
      "t": "p",
      "v": "The campaign prioritised leading magazines, newspapers and digital platforms relevant to luxury, design and lifestyle, while creating opportunities for the designers to speak directly to media about the brand's evolution into home."
     },
     {
      "t": "p",
      "v": "Media outreach targeted publications and platforms including Architectural Digest, India Today Home, ELLE Decor, The Telegraph, Times Now, Luxury Facts, Indulge (TNIE), India Today Lifestyle, GQ India, The Week and GoodHomes India."
     },
     {
      "t": "p",
      "v": "Beyond coverage generation, Apostrophe facilitated 20+ media opportunities across print, online and electronic platforms, along with relationship-building meetings with top media houses. The programme was designed not simply to secure individual stories, but to establish long-term relationships with key publications and create a credible editorial foundation for the category."
     }
    ],
    "impact": [
     {
      "t": "h",
      "v": "The Label"
     },
     {
      "t": "p",
      "v": "The sustained communications programme delivered 19.2M+ reach and ₹14.6M+ in PR value."
     },
     {
      "t": "p",
      "v": "Beyond individual launches, the work strengthened Abraham & Thakore’s visibility across fashion, luxury and design media, reinforcing its position as a leading voice in contemporary Indian design and creating sustained industry relevance across retail, collections and Fashion Week."
     },
     {
      "t": "h",
      "v": "Abraham & Thakore Home"
     },
     {
      "t": "p",
      "v": "The campaign successfully introduced Abraham & Thakore Home to the luxury design and interiors ecosystem, generating 20+ pieces of coverage across print, digital and electronic media."
     },
     {
      "t": "p",
      "v": "The sustained editorial approach helped establish the brand through factual, balanced and credible storytelling, while strengthening relationships with leading publications and creating a strong foundation for Abraham & Thakore's continued presence within the luxury home and design landscape."
     }
    ]
   },
   "gallery": [
    "work/abraham-thakore-1.webp",
    "work/abraham-thakore-2.webp",
    "work/abraham-thakore-3.webp",
    "work/abraham-thakore-4.webp",
    "work/abraham-thakore-5.webp",
    "work/abraham-thakore-6.webp",
    "work/abraham-thakore-7.webp",
    "work/at-home-1.webp",
    "work/at-home-2.webp",
    "work/at-home-3.webp",
    "work/at-home-4.webp"
   ],
   "sticker": "stickers/abraham-thakore.webp",
   "sw": 520,
   "sh": 147,
   "badge": false,
   "sd": 0.627,
   "aliases": [
    "at-home"
   ]
  },
  {
   "slug": "sameer-madan",
   "title": "Sameer Madan",
   "subtitle": "From niche couture to a contemporary name",
   "category": "luxury",
   "tags": [
    "Celebrity Relations",
    "Fashion & Design Culture"
   ],
   "image": "work/sameer-madan-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe has been the strategic PR partner for Sameer Madan, supporting the brand's evolution from a niche couture label into a recognised contemporary fashion name with growing visibility across India's luxury and fashion ecosystem."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To strengthen Sameer Madan's positioning within the contemporary luxury fashion landscape, build sustained visibility across influential fashion and lifestyle media, and establish stronger relevance through celebrity dressing, designer profiling and Fashion Week participation."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe led an integrated communications mandate spanning media relations, designer profiling, celebrity dressing and Fashion Week PR. Strategic editorial outreach secured coverage across leading publications including Vogue India and GQ India, while celebrity dressing initiatives placed Sameer Madan's designs on personalities including Madhuri Dixit, Kareena Kapoor, Rakul Preet, Manushi Chhillar and Yo Yo Honey Singh."
     },
     {
      "t": "p",
      "v": "For Lakmé Fashion Week 2024, Apostrophe managed end-to-end PR across show production, press engagement, runway coverage and post-show digital amplification, ensuring the collection reached both industry stakeholders and wider fashion audiences."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The combined approach strengthened Sameer Madan's visibility across luxury, fashion and design audiences, deepened editorial and industry relevance, and reinforced the brand's position as one of India's emerging contemporary fashion voices."
     }
    ]
   },
   "gallery": [
    "work/sameer-madan-2.webp",
    "work/sameer-madan-3.webp",
    "work/sameer-madan-4.webp",
    "work/sameer-madan-5.webp",
    "work/sameer-madan-6.webp",
    "work/sameer-madan-7.webp"
   ],
   "sticker": "stickers/sameer-madan.webp",
   "sw": 491,
   "sh": 61,
   "badge": false,
   "sd": 0.492,
   "slider": {
    "title": "Celebrity Features",
    "items": [
     {
      "src": "work/sameer-madan-c1.webp",
      "alt": "Madhuri Dixit in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c2.webp",
      "alt": "Rakulpreet Singh in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c3.webp",
      "alt": "Honey Singh in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c4.webp",
      "alt": "Nimrit Kaur in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c5.webp",
      "alt": "Kritika Khurana in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c6.webp",
      "alt": "Manushi Chhillar in Sameer Madan"
     },
     {
      "src": "work/sameer-madan-c7.webp",
      "alt": "Neeru Bajwa in Sameer Madan"
     }
    ],
    "ratio": "4 / 5"
   }
  },
  {
   "slug": "bally",
   "title": "Bally",
   "subtitle": "SS24 Father’s Day preview",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Strategic Collaborations"
   ],
   "image": "work/bally-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Bally partnered with Apostrophe Communications to host a Father's Day experience at DLF Emporio, centred around the preview of its SS24 collection. The event was designed to bring the collection into an elevated, experiential setting while creating a meaningful occasion for Bally's luxury clientele and community."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To create an intimate, premium experience around the SS24 collection, strengthen Bally's engagement with its clientele, and generate meaningful brand visibility through a culturally relevant Father's Day moment."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe led the event end-to-end, from guest-list curation and event ideation to partner management and on-ground execution. The experience brought together a carefully curated guest list within an elevated setting at DLF Emporio, complemented by bespoke food and beverage experiences through Caara."
     },
     {
      "t": "p",
      "v": "Apostrophe also secured an alcohol partner for the event and introduced a live engraving experience, allowing guests to personalise their Bally selections and adding a distinctive layer of customisation to the occasion."
     },
     {
      "t": "p",
      "v": "The event was further amplified through professionally produced visual content, extending the experience beyond the physical event and into Bally's digital ecosystem."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The experience created a distinctive and highly personalised expression of Bally's SS24 collection, combining product discovery, luxury hospitality and experiential customisation within a culturally relevant Father's Day occasion."
     },
     {
      "t": "p",
      "v": "The initiative strengthened client engagement while creating content and visibility that extended the impact of the event beyond the guest experience."
     }
    ]
   },
   "gallery": [
    "work/bally-2.webp",
    "work/bally-3.webp",
    "work/bally-4.webp",
    "work/bally-5.webp"
   ],
   "sticker": "stickers/bally.webp",
   "sw": 361,
   "sh": 242,
   "badge": false,
   "sd": 0.146
  },
  {
   "slug": "paul-smith",
   "title": "Paul Smith",
   "subtitle": "SS24 & AW24 collection launches",
   "category": "luxury",
   "tags": [
    "Experiences & Activations",
    "Retail & Store Launches"
   ],
   "image": "work/paul-smith-1.webp",
   "highlights": [
    {
     "value": "68",
     "label": "Guests at the SS24 launch",
     "prefix": "",
     "suffix": ""
    },
    {
     "value": "2",
     "label": "Seasonal launches",
     "prefix": "",
     "suffix": ""
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with Paul Smith across its SS24 and AW24 collection launches at DLF Emporio, creating intimate, experience-led occasions to introduce the collections to a carefully curated audience of fashion, lifestyle and luxury stakeholders."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To create premium launch experiences that brought the collections to life, generated genuine engagement among the brand's target audience, and translated collection discovery into stronger brand interest and commercial consideration."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe managed the launches end-to-end, beginning with event ideation and conceptualisation and the curation of relevant guest lists. For the SS24 launch, guest-listing was led by Sahil Marwah, Anania Tandon and Daksh Marwah, helping bring together a highly relevant audience for the collection."
     },
     {
      "t": "p",
      "v": "The experience was supported by carefully curated food and beverage offerings, with Apostrophe onboarding catering partners and securing alcohol sponsorships for both launches. For AW24, Kippis was brought on board to further elevate the F&B experience."
     },
     {
      "t": "p",
      "v": "Across both launches, Apostrophe also managed visual content creation, ensuring the collections and the overall experience were captured for digital amplification beyond the physical events."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The SS24 launch brought together 68 guests and generated strong enthusiasm around the collection, translating into heightened interest and subsequent sales. The successful AW24 launch further strengthened engagement around Paul Smith's seasonal collections, creating continued momentum and reinforcing the brand's presence within its luxury fashion audience."
     },
     {
      "t": "p",
      "v": "The repeat engagement across two seasonal launches reflected Apostrophe's ability to create consistent, elevated brand experiences while adapting the execution to each collection and occasion."
     }
    ]
   },
   "gallery": [
    "work/paul-smith-2.webp",
    "work/paul-smith-3.webp",
    "work/paul-smith-4.webp",
    "work/paul-smith-6.webp",
    "work/paul-smith-e1.webp",
    "work/paul-smith-e2.webp",
    "work/paul-smith-e3.webp",
    "work/paul-smith-e4.webp",
    "work/paul-smith-e5.webp"
   ],
   "sticker": "stickers/paul-smith.webp",
   "sw": 290,
   "sh": 58,
   "badge": false,
   "sd": 0.18
  },
  {
   "slug": "saundh",
   "title": "Saundh",
   "subtitle": "Collections, stores & creators",
   "category": "fashion",
   "tags": [
    "Retail & Store Launches",
    "Influencer Relations"
   ],
   "image": "work/saundh-1.webp",
   "highlights": [
    {
     "value": "2.3",
     "label": "Reach",
     "prefix": "",
     "suffix": "M+"
    },
    {
     "value": "1.6",
     "label": "PR value",
     "prefix": "₹",
     "suffix": "M+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe has been a strategic communications partner for Saundh, supporting the brand's growth through an integrated approach spanning collection campaigns, retail launches, media relations, influencer collaborations, celebrity sourcing and gifting."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To strengthen Saundh's visibility across fashion, lifestyle and regional audiences, build awareness around its collections and retail expansion, and establish the brand as a distinctive contemporary Indian fashion voice through sustained editorial, influencer and celebrity engagement."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe curated and led multiple collection-led campaigns across social media, creating consistent opportunities to showcase Saundh's design identity and drive audience engagement."
     },
     {
      "t": "p",
      "v": "As the brand expanded across Tier 1 and Tier 2 cities, Apostrophe supported store launches with targeted local print and digital media outreach, complemented by influencer engagement to create visibility within each market."
     },
     {
      "t": "p",
      "v": "The traditional PR mandate included targeted outreach to CAT-A fashion magazines and newspapers, with a focus on spokesperson profiling, collection launches, brand initiatives, CSR and charity relief efforts."
     },
     {
      "t": "p",
      "v": "Apostrophe also managed gifting and celebrity sourcing initiatives to create high-value brand associations and extend visibility beyond traditional editorial coverage."
     },
     {
      "t": "label",
      "v": "Influencer Collaborations included"
     },
     {
      "t": "p",
      "v": "Arushi Mehra, Nishtha Malik, Maggi Khushnaaz, Turner, Prerna Goel, Rasna Bhasin, Tarini Manchanda, Sanjana Rishi, Khushnaaz Turner, Sukhmani Gambhir, Komal Pandey, Sakshi Sinhwani and Sanjana Batra."
     },
     {
      "t": "p",
      "v": "The brand also achieved celebrity visibility through Pooja Hegde and Isha Malviya, further strengthening Saundh's presence within the fashion and celebrity ecosystem."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The integrated approach helped Saundh build sustained visibility across fashion media, regional publications, influencers and celebrity networks, supporting both collection-level communication and retail expansion."
     },
     {
      "t": "p",
      "v": "The media programme generated 2.3M+ reach and ₹1.6M+ calculated PR value, while the combination of collection campaigns, store launch amplification, influencer collaborations and celebrity visibility strengthened Saundh's presence across both established fashion audiences and emerging regional markets."
     }
    ]
   },
   "gallery": [
    "work/saundh-2.webp",
    "work/saundh-6.webp",
    "work/saundh-7.webp",
    "work/saundh-e1.webp",
    "work/saundh-e2.webp",
    "work/saundh-e3.webp",
    "work/saundh-e4.webp",
    "work/saundh-e5.webp",
    "work/saundh-e6.webp"
   ],
   "sticker": "stickers/saundh.webp",
   "sw": 220,
   "sh": 81,
   "badge": false,
   "sd": 0.159
  },
  {
   "slug": "truebrowns",
   "title": "trueBrowns",
   "subtitle": "Contemporary Indian fashion, amplified",
   "category": "fashion",
   "tags": [
    "Celebrity Relations",
    "Influencer Relations"
   ],
   "image": "work/truebrowns-1.webp",
   "highlights": [
    {
     "value": "17",
     "label": "Reach, media campaigns",
     "prefix": "",
     "suffix": "M+"
    },
    {
     "value": "4.1",
     "label": "Reach, Chitrangada Singh × trueBrowns",
     "prefix": "",
     "suffix": "M+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe has been a strategic communications partner for trueBrowns, building and amplifying the brand's presence across fashion, lifestyle and culture through an integrated mix of media relations, celebrity dressing, influencer collaborations, gifting and brand-led storytelling."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To establish trueBrowns as a distinctive contemporary Indian fashion brand, strengthen its visibility across influential fashion and lifestyle audiences, and create sustained cultural relevance through credible media, celebrity and creator associations."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe developed and executed an integrated communications programme spanning media relations, spokesperson profiling, collection launches, influencer collaborations, celebrity dressing, gifting, campaign amplification, celebrity endorsements, awards and thought leadership."
     },
     {
      "t": "p",
      "v": "Strategic media outreach was used to build the visibility of the brand and its spokespersons, while targeted influencer collaborations focused on relevant high-impact creators and fashion voices."
     },
     {
      "t": "label",
      "v": "Influencer Collaborations included"
     },
     {
      "t": "p",
      "v": "Komal Pandey, Siddharth Batra, Roshni Bhatia, Dipti Dhillon, Priya Yadav, Faye D'Souza, Sukhneet Wadhwa, Urmi Daga, Nilu Yuleenthapa, Aayushi Bangur and Deeksha Khurana."
     },
     {
      "t": "p",
      "v": "Apostrophe also spearheaded the launch of the Chitrangada Singh × trueBrowns Festive Edit, combining celebrity association with strategic media outreach and digital amplification."
     },
     {
      "t": "label",
      "v": "Celebrity Dressing included"
     },
     {
      "t": "p",
      "v": "Genelia D'Souza, Pooja Hegde, Madhuri Dixit, Mrunal Thakur, Sania Mirza, Sara Ali Khan, Malvika Mahan, Ahana Kumra, Yami Gautam, Vidya Balan, Kiara Advani, Kajol, Sargun Mehta, Neelam Kothari and Nushrratt Bharuccha."
     },
     {
      "t": "p",
      "v": "The brand also achieved celebrity visibility through Alaya F, Ananya Panday, Genelia D'Souza, Vedang Raina and Rajkummar Rao, including Rajkummar Rao wearing trueBrowns for Rakhi."
     },
     {
      "t": "p",
      "v": "Beyond celebrity and creator engagement, Apostrophe coordinated and amplified brand campaigns and celebrity endorsements, secured award recognitions, and created thought-leadership opportunities through industry speakerships for both the brand and its founder."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The integrated programme delivered sustained visibility across editorial, celebrity, influencer and digital ecosystems, strengthening trueBrowns' association with contemporary Indian fashion and expanding its relevance among fashion-conscious audiences."
     },
     {
      "t": "p",
      "v": "The Chitrangada Singh × trueBrowns campaign generated 4.1M+ reach and ₹3.6M+ calculated PR value, while other media campaigns delivered 17M+ reach with ₹9.3M+ calculated PR value and 8.7M+ reach with ₹6.9M+ calculated PR value."
     },
     {
      "t": "p",
      "v": "The combination of strategic media coverage, high-profile celebrity dressing, creator collaborations and social amplification enabled trueBrowns to build consistent cultural visibility and a stronger contemporary fashion identity."
     }
    ]
   },
   "gallery": [
    "work/truebrowns-2.webp",
    "work/truebrowns-3.webp",
    "work/truebrowns-4.webp",
    "work/truebrowns-5.webp",
    "work/truebrowns-6.webp"
   ],
   "sticker": "stickers/truebrowns.webp",
   "sw": 510,
   "sh": 76,
   "badge": false,
   "sd": 0.241
  },
  {
   "slug": "cover-story",
   "title": "Cover Story",
   "subtitle": "Fashion & Lifestyle",
   "category": "fashion",
   "tags": [
    "Influencer Relations",
    "Media & Storytelling"
   ],
   "image": "work/cover-story-1.webp",
   "highlights": [],
   "placeholder": true,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     },
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ]
   },
   "gallery": [
    "work/cover-story-2.webp"
   ],
   "sticker": "stickers/cover-story.webp",
   "sw": 520,
   "sh": 112,
   "badge": false,
   "sd": 0.16
  },
  {
   "slug": "forever-new",
   "title": "Forever New",
   "subtitle": "Fashion & Lifestyle",
   "category": "fashion",
   "tags": [
    "Influencer Relations",
    "Media & Storytelling"
   ],
   "image": "work/forever-new-1.webp",
   "highlights": [],
   "placeholder": true,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     },
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ]
   },
   "gallery": [
    "work/forever-new-2.webp",
    "work/forever-new-3.webp"
   ],
   "sticker": "stickers/forever-new.webp",
   "sw": 446,
   "sh": 42,
   "badge": false,
   "sd": 0.326
  },
  {
   "slug": "superdry",
   "title": "Superdry",
   "subtitle": "Influencers, celebrity dressing & #SDMYWAY",
   "category": "fashion",
   "tags": [
    "Influencer Relations",
    "Celebrity Relations",
    "Media & Storytelling",
    "Retail & Store Launches"
   ],
   "image": "work/superdry-1.webp",
   "highlights": [
    {
     "value": "60",
     "label": "Reach",
     "prefix": "",
     "suffix": "M"
    },
    {
     "value": "46",
     "label": "PR value",
     "prefix": "₹",
     "suffix": "M"
    },
    {
     "value": "27.7",
     "label": "Audience reached by #SDMYWAY celebrity posts",
     "prefix": "",
     "suffix": "M"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Superdry's identity brings together vintage Americana, Japanese-inspired graphics and British style. Apostrophe partnered with Superdry India across media relations, influencer marketing and activations, celebrity dressing, store launch events and campaign strategy."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To build awareness of Superdry in India and translate its vintage Americana, Japanese-graphic and British-style identity into culturally relevant content, engaging audiences through fashion and lifestyle creators, celebrity moments and store launches."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe drove Superdry's brand narrative through a strong influencer-led strategy, activating key fashion and lifestyle creators. Influencer collaborations worked hand in hand with celebrity dressing and store launch moments, amplified further through extensive press coverage and targeted media outreach."
     },
     {
      "t": "list",
      "label": "Celebrity dressing included",
      "v": [
       "Aditya Roy Kapur",
       "Aditya Seal",
       "Kartik Aaryan"
      ]
     },
     {
      "t": "h",
      "v": "#SDMYWAY: Superdry India's First Campaign"
     },
     {
      "t": "p",
      "v": "In tandem with the brand team, Apostrophe curated #SDMYWAY, Superdry India's first campaign, in collaboration with Kubbra Sait, Jim Sarbh, Aparshakti Khurana, Tahira Kashyap and Guru Randhawa. Built on the tagline “Whoever You Are, Wear It Your Way”, its messaging centred on breaking norms, celebrating individuality and inspiring millennials."
     },
     {
      "t": "p",
      "v": "Our role was end to end: conceptualisation and ideation, building a narrative around the brand's key messaging, identifying the right faces and onboarding Man's World as media partner for wider reach."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The influencer-led strategy translated into extensive press visibility, with coverage across leading fashion and lifestyle publications including GQ, Elle and Grazia, delivering a reach of 60M and a PR value of ₹46M."
     },
     {
      "t": "p",
      "v": "For #SDMYWAY, Man's World promoted the campaign across its platforms with a total reach of 1.5M, and all five celebrities shared it on their social media, exposing an audience of 27.7M to the brand's messaging. The campaign also produced personalised content for the Indian fashion market, which the brand ran on its social media handles, its website and across its stores."
     },
     {
      "t": "p",
      "v": "Celebrity dressing moments and store launch activations amplified this reach further, placing Superdry firmly within premium media and cultural conversation."
     }
    ]
   },
   "gallery": [
    "work/superdry-2.webp",
    "work/superdry-3.webp",
    "work/superdry-4.webp",
    "work/superdry-5.webp"
   ],
   "sticker": "stickers/superdry.webp",
   "sw": 515,
   "sh": 115,
   "badge": false,
   "sd": 0.406,
   "slider": {
    "title": "Celebrities in Superdry",
    "ratio": "3 / 4",
    "items": [
     {
      "src": "work/superdry-c1.webp",
      "alt": "Aditya Roy Kapur in Superdry"
     },
     {
      "src": "work/superdry-c2.webp",
      "alt": "Aditya Seal in Superdry"
     },
     {
      "src": "work/superdry-c3.webp",
      "alt": "Kartik Aaryan in Superdry"
     },
     {
      "src": "work/superdry-c4.webp",
      "alt": "Superdry India #SDMYWAY campaign"
     },
     {
      "src": "work/superdry-c5.webp",
      "alt": "Superdry India #SDMYWAY campaign"
     },
     {
      "src": "work/superdry-c6.webp",
      "alt": "Superdry India #SDMYWAY campaign"
     },
     {
      "src": "work/superdry-c7.webp",
      "alt": "Superdry India #SDMYWAY campaign"
     }
    ]
   }
  },
  {
   "slug": "stonex",
   "title": "Stonex",
   "subtitle": "Imprint on Time",
   "category": "interiors",
   "tags": [
    "Strategic Collaborations",
    "Media & Storytelling"
   ],
   "image": "work/stonex-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe worked with Stonex India to build visibility for the brand across luxury, architecture, interiors, design, automotive and corporate media, creating platforms that brought its premium materials and experience-led proposition to influential industry audiences."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To strengthen Stonex's positioning beyond its product category by creating meaningful associations with luxury, design and architecture, while building relationships with influential media, architects, designers and premium consumer audiences."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe developed a multi-dimensional communications programme spanning strategic partnerships, experiential initiatives, media engagement, influencer relations and thought-leadership content."
     },
     {
      "t": "p",
      "v": "As part of the Stonex × McLaren collaboration, Apostrophe supported the exclusive showcase of McLaren's luxury car range, creating a natural intersection between two premium brands united by craftsmanship, innovation and high-end design."
     },
     {
      "t": "p",
      "v": "Apostrophe also hosted a curated Stonex FAM Trip for media and influencers to the brand's Kishangarh facility and experience centre. The visit was designed as an immersive introduction to Stonex's world, moving beyond a conventional factory visit to showcase the scale, craftsmanship and creative possibilities of the marble industry."
     },
     {
      "t": "p",
      "v": "A dedicated Media Meet & Greet at Kishangarh brought together journalists and writers covering corporate, lifestyle, interiors and architecture. The guest list included media from AD, ELLE Decor, Luxebook, The Hindu, BusinessLine, BW Businessworld, Stir World, The Hindu, Moneycontrol, The Pioneer, The Architect's Diary, Glitz, Architecture, Architecture + Design and Zee Business."
     },
     {
      "t": "p",
      "v": "Apostrophe also developed the Imprint on Time campaign, curating a powerful mix of architects and design visionaries whose work reflects the intersection of functionality, artistry and enduring design. The initiative featured Priyanka Khanna & Rudraksh Charan – 42mm Architecture, Niroop Kumar Reddy – NA Architects, Prasanna Pravatikar – Cubism Architects, HP Lakhani – 23DC Architects, Hiren Patel – Fab Interiors, Fab Studio and Subhash Associates."
     },
     {
      "t": "p",
      "v": "The Expert Series was conceptualised as a 360-degree media and content initiative in association with Architectural Digest and Hotstar, positioning the series as an owned-content platform for Stonex's website and community. The series spotlighted leading artists and architects, showcasing their work and exploring the ideas and craftsmanship that create an enduring “imprint on time.”"
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The programme created meaningful engagement between Stonex and influential stakeholders across architecture, interiors, design, luxury and lifestyle, while extending the brand's narrative beyond marble and materials into the larger world of design and craftsmanship."
     },
     {
      "t": "p",
      "v": "Through immersive experiences, targeted media engagement, premium brand partnerships and original content, Apostrophe helped Stonex build stronger relationships with the people shaping India's design landscape and generate sustained industry visibility around the brand."
     }
    ]
   },
   "gallery": [],
   "sticker": "stickers/stonex.webp",
   "sw": 169,
   "sh": 60,
   "badge": false,
   "sd": 0.131
  },
  {
   "slug": "fcml",
   "title": "DETAILS B.E. by FCML",
   "subtitle": "Conversations on materiality",
   "category": "interiors",
   "tags": [
    "Media & Storytelling",
    "Influencer Relations"
   ],
   "image": "work/fcml-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with DETAILS B.E. by FCML to build a distinctive brand narrative around materiality, craftsmanship and considered design. The campaign brought together leading voices from India's architecture and interior design community to explore the thinking and intent behind exceptional spaces and products."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To position DETAILS B.E. by FCML as a premium, design-led and material-driven bath solutions brand, while leveraging FCML's established relationships within India's architecture and design ecosystem to build credibility and relevance among influential design audiences."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe conceptualised and executed an intimate, design-forward conversation series featuring some of India's most respected architects and designers."
     },
     {
      "t": "p",
      "v": "The campaign explored themes of intention, materiality, precision, process and authenticity, using the perspectives of established design voices to create a richer narrative around the brand and its approach to design."
     },
     {
      "t": "list",
      "label": "The campaign featured",
      "v": [
       "Ekta & Rajiv, RED Architects",
       "Tanya Puri Chhowala, Sanjay Puri Architects / Mix by Tanya",
       "Akshat Bhatt, Founder, Architecture Discipline",
       "Sandeep Khosla, Founder, Khosla & Anand",
       "Ashmit Alag, Architect",
       "Vaishali Kamdar, Founder, Vaishali Kamdar Associates"
      ]
     },
     {
      "t": "p",
      "v": "The resulting content positioned the campaign within the wider architecture and interiors conversation, allowing the brand to communicate through credible industry voices rather than conventional product-led messaging."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The campaign elevated DETAILS B.E. by FCML as a considered, premium and design-focused brand, while reinforcing FCML's two-decade legacy and relationships with India's leading architecture and design voices."
     },
     {
      "t": "p",
      "v": "By bringing together established practitioners and meaningful conversations around materiality and design, Apostrophe helped create a stronger design authority and cultural relevance for the brand."
     }
    ]
   },
   "gallery": [
    "work/fcml-2.webp",
    "work/fcml-3.webp",
    "work/fcml-4.webp"
   ],
   "sticker": "stickers/fcml.webp",
   "sw": 199,
   "sh": 56,
   "badge": false,
   "sd": 0.218
  },
  {
   "slug": "governor-house",
   "title": "Governor House",
   "subtitle": "Two preview weekends",
   "category": "dining",
   "tags": [
    "Experiences & Activations",
    "Media & Storytelling"
   ],
   "image": "work/governor-house-1.webp",
   "highlights": [
    {
     "value": "2",
     "label": "Exclusive preview weekends",
     "prefix": "",
     "suffix": ""
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with Governor House to create visibility around the property's launch and establish it within the luxury hospitality and lifestyle ecosystem. The mandate brought together strategic PR, curated guest experiences and KOL engagement to introduce the property to a highly relevant audience."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To generate awareness and anticipation around the property through exclusive preview experiences, build relationships with influential media and tastemakers, and position Governor House as a distinctive luxury hospitality destination."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe led the end-to-end PR and launch management across two exclusive pre-view weekends, combining media relations with carefully curated guest experiences."
     },
     {
      "t": "p",
      "v": "A highly considered guest list brought together media, HNIs, influencers and tastemakers, including Geetika Sachdev, Pallavi Pasricha, Shubham Bhatnagar, Sayanti Halder, Angad Singh Gandhi, Rosella Stephen, Aishwarya Subramanyam, Ajay Nayyar, Jamal Shaikh, Sanskriti Sharma, Pawan Soni, Parth Bajaj, Puneet Yadav, Ruth D'Souza Prabhu, Aparna Sharma, Varun Rana, Anirban Blah, Kunal Walia, Kanu Sharma, Sam Kaur, Ruchika Mehta and Raman Dhingra."
     },
     {
      "t": "p",
      "v": "The guest experience was designed around the property itself, with welcome lunches, curated dining experiences, wellness and cultural activities, traditional welcomes and immersive property experiences creating a considered introduction to Governor House."
     },
     {
      "t": "p",
      "v": "On the PR side, Apostrophe managed guest outreach, coordination and RSVP management, facilitated media interactions and developed post-event storytelling across relevant luxury, lifestyle and hospitality platforms."
     },
     {
      "t": "p",
      "v": "The programme was further supported through KOL and community interactions, extending the property's visibility through social and digital conversations beyond the preview weekends."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The two preview weekends created an immediate network of influential media, luxury audiences, KOLs and tastemakers around Governor House."
     },
     {
      "t": "p",
      "v": "The combination of immersive hospitality, strategic guest curation and targeted media engagement helped establish the property within relevant luxury, lifestyle and hospitality conversations, while creating sustained opportunities for editorial and social amplification."
     }
    ]
   },
   "gallery": [
    "work/governor-house-2.webp",
    "work/governor-house-3.webp",
    "work/governor-house-4.webp",
    "work/governor-house-5.webp",
    "work/governor-house-6.webp"
   ],
   "sticker": "stickers/governor-house.webp",
   "sw": 480,
   "sh": 365,
   "badge": true,
   "sd": 0.963
  },
  {
   "slug": "tres",
   "title": "Tres",
   "subtitle": "Dining & Hospitality",
   "category": "dining",
   "tags": [
    "Media & Storytelling",
    "Influencer Relations"
   ],
   "image": "",
   "tone": 1,
   "highlights": [],
   "placeholder": true,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus, posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum."
     },
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "Donec ullamcorper nulla non metus auctor fringilla. Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum, nullam quis risus eget urna mollis ornare vel eu leo."
     }
    ]
   },
   "gallery": [],
   "sticker": "stickers/tres.webp",
   "sw": 160,
   "sh": 108,
   "badge": false,
   "sd": 0.158
  },
  {
   "slug": "lopera",
   "title": "L’Opéra",
   "subtitle": "Culture-led moments & collaborations",
   "category": "dining",
   "tags": [
    "Media & Storytelling",
    "Influencer Relations"
   ],
   "image": "work/lopera-1.webp",
   "highlights": [],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with L’Opéra to build relevance and conversation around the brand through topical cultural moments, creator collaborations and curated community initiatives. The approach focused on taking the brand beyond traditional product communication and integrating it naturally into food, lifestyle and cultural conversations."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To create consistent visibility for L’Opéra through timely, culturally relevant campaigns and collaborations, while connecting the brand with credible creators, communities and tastemakers across food, lifestyle and culture."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe developed and coordinated a series of topical-day campaigns and strategic collaborations, using relevant cultural moments and communities as entry points for brand storytelling."
     },
     {
      "t": "p",
      "v": "For Father’s Day, collaborations with Architlost and Hoorvi Valaya created relevant content around the occasion."
     },
     {
      "t": "p",
      "v": "The Chocolate Day campaign brought together Ekta Marwaha, Mili Anand and Sasha Grewal, using the occasion to create social engagement and brand visibility."
     },
     {
      "t": "p",
      "v": "The Cereal Killer Cookbook Club collaboration brought together Ruchira Hoon, SunniBeta, M Behl, Suhaani, Bijay Thapa and BKT List, connecting L’Opéra with a curated food and culture community."
     },
     {
      "t": "p",
      "v": "For L’Opéra for Yavi × A Clay Story, Apostrophe facilitated a collaboration involving Dandydujour, Yavi and LovestruckcowHQ, placing the brand within a design, lifestyle and culture-led conversation."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The programme gave L’Opéra a consistent presence across food, lifestyle, culture and creator communities, using topical moments and collaborations to make the brand part of conversations beyond its core product proposition."
     },
     {
      "t": "p",
      "v": "By combining occasion-led campaigns with carefully selected creator, community and cultural collaborations, Apostrophe helped build a more contemporary and culturally connected brand presence."
     }
    ]
   },
   "gallery": [
    "work/lopera-2.webp",
    "work/lopera-3.webp",
    "work/lopera-4.webp",
    "work/lopera-5.webp"
   ],
   "sticker": "stickers/lopera.webp",
   "sw": 211,
   "sh": 134,
   "badge": false,
   "sd": 0.109
  },
  {
   "slug": "beeyoung",
   "title": "BeeYoung",
   "subtitle": "Culture, collaborations & strong beer",
   "category": "dining",
   "tags": [
    "Influencer Relations",
    "Strategic Collaborations"
   ],
   "image": "work/beeyoung-1.webp",
   "highlights": [
    {
     "value": "1.8",
     "label": "Total views",
     "prefix": "",
     "suffix": "M+"
    },
    {
     "value": "27.6",
     "label": "Total shares",
     "prefix": "",
     "suffix": "K"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe Communications partnered with BeeYoung to build visibility and relevance for the brand within India's competitive strong beer category. The mandate spanned media relations, influencer marketing, social media, gifting, event associations and cross-brand collaborations, with a focus on creating a distinctive and culturally relevant identity for the brand."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To strengthen BeeYoung's presence within the strong beer category, drive consumer engagement across digital and experiential touchpoints, and build the visibility and brand equity required to support expansion into new markets."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe developed an integrated communications programme combining media and product-led coverage, event associations, influencer collaborations, social media campaigns, gifting and brand partnerships."
     },
     {
      "t": "p",
      "v": "Targeted media outreach secured visibility across ET Retail, Ambrosia, Financial Express, GQ, Hindu BusinessLine, Architecture + Design, ET Hospitality, Brewer World, NDTV Food and Femina India, creating consistent conversations around the brand and its products."
     },
     {
      "t": "p",
      "v": "BeeYoung was also strategically associated with high-impact events including Sagar Wali Qawalli, Talwiinder – Christmas Carnival, The Grub Fest, Outrage Festival, Horn Ok Festival and Toast – Wine and Beer Festival, creating opportunities to connect the brand with relevant cultural and lifestyle audiences."
     },
     {
      "t": "p",
      "v": "The influencer programme brought together creators including Eshaan Duggal, Arushi and Chirag, The Whiskeypedia, Parth Nangru, Uditya Nain, Vikas Rawat and Priyank Tiwari, alongside influencer collaborations with Naman Kapoor and Rytham Vig, Moose Jattana and Arshvir Wahi, and Ranvir Narula and Tanish Pal."
     },
     {
      "t": "list",
      "label": "Apostrophe also developed a series of cross-brand collaborations to expand BeeYoung's reach through complementary consumer communities. These included",
      "v": [
       "BeeYoung × Pipo Foods: 44K followers | 525 content interactions",
       "BeeYoung × Uncle Jacks: 56K followers | 873 content interactions",
       "BeeYoung × Wat-a-Burger: 21K followers | 1,403 content interactions",
       "BeeYoung × Cornitos: 34K followers | 840 content interactions",
       "BeeYoung × Fleurons: 10K followers | 732 content interactions",
       "BeeYoung × Artisan Meats: 5K followers | 411 content interactions",
       "BeeYoung × &Blooms: 10K followers | 758 content interactions"
      ]
     },
     {
      "t": "p",
      "v": "The brand also participated in cross-brand campaigns with Sassy Begum and Burgrill, further extending its presence across food, lifestyle and youth-oriented communities."
     },
     {
      "t": "p",
      "v": "On social media, Apostrophe spearheaded campaigns including Garmi Ka Cheer BeeYoung Beer, a vibrant summer-led campaign built around the joy of chilling with BeeYoung; Daughter's Day Giveaway, designed to create an emotional connection around the occasion; and Kuch Alag Si Diwali, which positioned BeeYoung within unique and memorable festive celebrations."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The integrated programme generated 1,816,598 total views and 27,646 total shares, with a total influencer spend of ₹2.34L."
     },
     {
      "t": "p",
      "v": "The sustained media, event, influencer and social strategy helped BeeYoung build stronger recognition within the strong beer category while creating a broader association with culture, food, music, entertainment and social occasions."
     },
     {
      "t": "list",
      "label": "The brand's product and market positioning was further validated through multiple industry recognitions, including",
      "v": [
       "Ambrosia IND Spirit 2023: Best Packaging Awards 2023, Unique Packaging",
       "Brewer World 2023: Packaged Strong Lager, Silver",
       "European Beer Challenge 2023",
       "Spiritz Selection Awards 2021 & 2022: BeeYoung Gold",
       "Brewer World Conclave 2022: Gold in Packaging & Liquid Tasting",
       "Spiritz Selection Awards 2020: Bronze, Strong Lager (Packaged)",
       "Homegrown: Silver in Liquid Tasting",
       "Small Business Awards 2020: Business of the Year",
       "Spiritz Achievers Awards 2020: Fastest Growing Brand, Gold",
       "Spiritz Achievers Awards 2019: Best Debutant Beer of the Year"
      ]
     },
     {
      "t": "p",
      "v": "The combination of earned media, cultural associations, creator advocacy, social storytelling and strategic collaborations helped establish BeeYoung as a more distinctive and culturally connected player within the strong beer category."
     }
    ]
   },
   "gallery": [
    "work/beeyoung-2.webp",
    "work/beeyoung-3.webp",
    "work/beeyoung-4.webp",
    "work/beeyoung-5.webp"
   ],
   "sticker": "stickers/beeyoung.webp",
   "sw": 136,
   "sh": 51,
   "badge": false,
   "sd": 0.355
  },
  {
   "slug": "flow",
   "title": "FLOW",
   "subtitle": "A launch that became a community",
   "category": "dining",
   "tags": [
    "Experiences & Activations",
    "Strategic Collaborations"
   ],
   "image": "work/flow-1.webp",
   "highlights": [
    {
     "value": "700",
     "label": "Guests at launch",
     "prefix": "",
     "suffix": "+"
    },
    {
     "value": "25",
     "label": "Media queries in 11 weeks",
     "prefix": "",
     "suffix": "+"
    }
   ],
   "placeholder": false,
   "sections": {
    "background": [
     {
      "t": "p",
      "v": "Apostrophe partnered with FLOW to build awareness around its launch and establish the venue as a relevant destination within Delhi's food, lifestyle and cultural ecosystem. The mandate extended beyond launch PR to include community building, media engagement, influencer programming and strategic collaborations that could sustain interest beyond the opening."
     }
    ],
    "objective": [
     {
      "t": "p",
      "v": "To create a high-impact launch for FLOW, establish strong visibility across Delhi's food, hospitality, lifestyle and design communities, and build an engaged network of influencers, media, social KOLs and community platforms that could drive sustained discovery and footfall."
     }
    ],
    "solution": [
     {
      "t": "p",
      "v": "Apostrophe conceptualised and coordinated the FLOW launch event, managing guest-listing and media outreach. The launch brought together 700+ influencers, social KOLs, friends and family, creating an immediate and high-energy introduction to the venue."
     },
     {
      "t": "p",
      "v": "Key attendees included Tejeshwar Sandhoo, Param Sahib, Dhruv Oberoi, Suvir Saran, Gursakhi Lugani, Ikisvon, Ankita Rai Tiwari, Saasha Sarin, Shaurya Athley, Nirja Dutt, Hyesun Anh of the Korean Embassy, Magandeep Singh and Ankit Rai, alongside Amanda Bhandari and Jas Mehta."
     },
     {
      "t": "p",
      "v": "Post-launch, Apostrophe maintained an active media and influencer engagement programme. The team coordinated 25+ media queries during the first 11 weeks, while aligning reviews and interactions with senior media and food critics including Marryam Reshi, Rocky & Mayur, Pawan Soni and Anoothi Vishal. Additional media critic interactions included Sameer Bawa."
     },
     {
      "t": "p",
      "v": "The venue was positioned across relevant Category A print and digital publications, with coverage and outreach spanning Delhi Times / What's Hot, Architectural Digest, Financial Express, ET Hospitality, BW BusinessWorld, Architecture+Design, The Times of India and Travel + Leisure."
     },
     {
      "t": "p",
      "v": "To sustain creator engagement, Apostrophe coordinated 15–20 influencer tables every month during the first quarter, creating an ongoing stream of organic discovery and social content rather than relying solely on launch-day visibility."
     },
     {
      "t": "p",
      "v": "Community building formed another important pillar of the mandate. Apostrophe coordinated and organised two S.U.P.W. workshops, Cheers, in collaboration with The Ideas Lab and Shreya Soni, hosted The Leap Club's Six Thinking Hats – Delhi edition at FLOW, and coordinated the LBB × Pinterest “PINSPIRED: Pinterest Creators Connect” event."
     },
     {
      "t": "p",
      "v": "The team also explored non-commercial digital collaborations with DforDelhi and developed community partnerships with Rupali Dean / The Explorers Club, The Leap Club and The Ideas Lab, including a sushi masterclass."
     }
    ],
    "impact": [
     {
      "t": "p",
      "v": "The launch established FLOW as a destination with immediate visibility across Delhi's hospitality, food, lifestyle, design and social communities, with 700+ attendees at the opening event and sustained influencer programming through the first quarter."
     },
     {
      "t": "p",
      "v": "Within the first 11 weeks, Apostrophe coordinated 25+ media queries, secured visibility across leading print and digital publications, and created ongoing engagement through critic interactions, influencer tables and community-led experiences."
     },
     {
      "t": "p",
      "v": "The approach helped FLOW move beyond a one-time launch moment to build an active ecosystem of media, creators, communities and cultural partners, giving the venue sustained relevance within Delhi's evolving hospitality landscape."
     }
    ]
   },
   "gallery": [
    "work/flow-2.webp",
    "work/flow-3.webp"
   ],
   "sticker": "stickers/flow.webp",
   "sw": 206,
   "sh": 164,
   "badge": false,
   "sd": 0.21
  }
 ],
 "clientIndex": [
  {
   "name": "Luxury Retail",
   "brands": [
    {
     "name": "BVLGARI",
     "logo": "logos/bvlgari.webp",
     "w": 720,
     "h": 78,
     "slug": "bvlgari-jwc"
    },
    {
     "name": "Johnson Watch Co.",
     "logo": "logos/johnson-watch-co.webp",
     "w": 607,
     "h": 180
    },
    {
     "name": "Chopard",
     "logo": "logos/chopard.webp",
     "w": 503,
     "h": 180,
     "slug": "chopard-jwc"
    },
    {
     "name": "Omega",
     "logo": "logos/omega.webp",
     "w": 370,
     "h": 180,
     "slug": "omega-ethos"
    },
    {
     "name": "TAG Heuer",
     "logo": "logos/tag-heuer.webp",
     "w": 297,
     "h": 180
    },
    {
     "name": "Rado",
     "logo": "logos/rado.webp",
     "w": 569,
     "h": 180,
     "slug": "rado"
    },
    {
     "name": "Tiffany & Co.",
     "logo": "logos/tiffany-and-co.webp",
     "w": 720,
     "h": 93
    },
    {
     "name": "Versace",
     "logo": "logos/versace.webp",
     "w": 329,
     "h": 180
    },
    {
     "name": "Ferragamo",
     "logo": "logos/ferragamo.webp",
     "w": 720,
     "h": 86
    },
    {
     "name": "Bally",
     "logo": "logos/bally.webp",
     "w": 269,
     "h": 180,
     "slug": "bally"
    },
    {
     "name": "Paul Smith",
     "logo": "logos/paul-smith.webp",
     "w": 720,
     "h": 144,
     "slug": "paul-smith"
    },
    {
     "name": "Brooks Brothers",
     "logo": "logos/brooks-brothers.webp",
     "w": 452,
     "h": 180
    },
    {
     "name": "Mrunalini Rao",
     "logo": "logos/mrunalini-rao.webp",
     "w": 720,
     "h": 95,
     "slug": "mrunalini-rao"
    },
    {
     "name": "Abraham & Thakore",
     "logo": "logos/abraham-and-thakore.webp",
     "w": 635,
     "h": 180,
     "slug": "abraham-thakore"
    },
    {
     "name": "Sameer Madan",
     "logo": "logos/sameer-madan.webp",
     "w": 720,
     "h": 89,
     "slug": "sameer-madan"
    },
    {
     "name": "Pankaj & Nidhi",
     "logo": "logos/pankaj-and-nidhi.webp",
     "w": 341,
     "h": 180
    },
    {
     "name": "Jorah",
     "logo": "logos/jorah.webp",
     "w": 510,
     "h": 180
    },
    {
     "name": "Ordinaree"
    },
    {
     "name": "Vazaneh"
    },
    {
     "name": "Studio Medium",
     "logo": "logos/studio-medium.webp",
     "w": 720,
     "h": 60
    },
    {
     "name": "The Chanakya",
     "logo": "logos/the-chanakya.webp",
     "w": 142,
     "h": 180
    },
    {
     "name": "JJ Valaya",
     "logo": "logos/jj-valaya.webp",
     "w": 720,
     "h": 103
    },
    {
     "name": "Raghav Rathore",
     "logo": "logos/raghavendra-rathore.webp",
     "w": 231,
     "h": 180
    },
    {
     "name": "Elisha Wadhwani",
     "logo": "logos/elisha-wadhwani.webp",
     "w": 297,
     "h": 180
    },
    {
     "name": "Tarun Tahiliani",
     "logo": "logos/tarun-tahiliani-v2.webp",
     "w": 720,
     "h": 68,
     "slug": "tarun-tahiliani"
    },
    {
     "name": "Apala",
     "logo": "logos/apala-v2.webp",
     "w": 371,
     "h": 180,
     "slug": "apala"
    },
    {
     "name": "Berluti"
    },
    {
     "name": "René Caovilla"
    }
   ]
  },
  {
   "name": "Fashion & Lifestyle",
   "brands": [
    {
     "name": "Bath & Body Works",
     "logo": "logos/bath-and-body-works.webp",
     "w": 215,
     "h": 180,
     "slug": "bath-body-works"
    },
    {
     "name": "Saundh",
     "logo": "logos/saundh.webp",
     "w": 489,
     "h": 180,
     "slug": "saundh"
    },
    {
     "name": "trueBrowns",
     "logo": "logos/truebrowns.webp",
     "w": 720,
     "h": 107,
     "slug": "truebrowns"
    },
    {
     "name": "Cover Story",
     "logo": "logos/cover-story.webp",
     "w": 720,
     "h": 155,
     "slug": "cover-story"
    },
    {
     "name": "Forever New",
     "logo": "logos/forever-new.webp",
     "w": 720,
     "h": 68,
     "slug": "forever-new"
    },
    {
     "name": "Superdry",
     "logo": "logos/superdry.webp",
     "w": 671,
     "h": 180,
     "slug": "superdry"
    },
    {
     "name": "Diesel",
     "logo": "logos/diesel.webp",
     "w": 472,
     "h": 180
    },
    {
     "name": "Teejh"
    },
    {
     "name": "Joker & Witch"
    },
    {
     "name": "Bunaai",
     "logo": "logos/bunaai.webp",
     "w": 494,
     "h": 180
    },
    {
     "name": "Benefit Cosmetics",
     "logo": "logos/benefit-cosmetics.webp",
     "w": 550,
     "h": 180
    },
    {
     "name": "True Religion",
     "logo": "logos/true-religion.webp",
     "w": 720,
     "h": 147
    },
    {
     "name": "GANT",
     "logo": "logos/gant.webp",
     "w": 352,
     "h": 180
    },
    {
     "name": "G-Star RAW",
     "logo": "logos/g-star-raw.webp",
     "w": 720,
     "h": 66
    },
    {
     "name": "Purearth",
     "logo": "logos/purearth.webp",
     "w": 720,
     "h": 90
    },
    {
     "name": "Hamleys",
     "logo": "logos/hamleys.webp",
     "w": 338,
     "h": 180
    },
    {
     "name": "Replay",
     "logo": "logos/replay.webp",
     "w": 720,
     "h": 151
    },
    {
     "name": "Coyu",
     "logo": "logos/coyu.webp",
     "w": 412,
     "h": 104
    },
    {
     "name": "The House of Rare",
     "logo": "logos/house-of-rare.webp",
     "w": 720,
     "h": 82
    },
    {
     "name": "TASVA",
     "logo": "logos/tasva.webp",
     "w": 720,
     "h": 138,
     "slug": "tasva"
    },
    {
     "name": "SNKRHOOD"
    },
    {
     "name": "LITLIFE"
    }
   ]
  },
  {
   "name": "Interiors & Living",
   "brands": [
    {
     "name": "Envisage",
     "logo": "logos/envisage.webp",
     "w": 592,
     "h": 128
    },
    {
     "name": "Stonex",
     "logo": "logos/stonex.webp",
     "w": 507,
     "h": 180,
     "slug": "stonex"
    },
    {
     "name": "FCML",
     "slug": "fcml",
     "logo": "logos/fcml.webp",
     "w": 640,
     "h": 180
    },
    {
     "name": "Abraham & Thakore Home",
     "logo": "logos/abraham-and-thakore-home.webp",
     "w": 616,
     "h": 180,
     "slug": "abraham-thakore"
    },
    {
     "name": "Lladró",
     "logo": "logos/lladro.webp",
     "w": 635,
     "h": 180,
     "slug": "lladro"
    },
    {
     "name": "Glass Sutra",
     "logo": "logos/glass-sutra.webp",
     "w": 290,
     "h": 180
    },
    {
     "name": "Pottery Barn Kids",
     "logo": "logos/pottery-barn-kids.webp",
     "w": 471,
     "h": 180
    },
    {
     "name": "West Elm",
     "logo": "logos/west-elm.webp",
     "w": 720,
     "h": 121
    },
    {
     "name": "Ikkis",
     "logo": "logos/ikkis.webp",
     "w": 497,
     "h": 180
    },
    {
     "name": "DecorKart"
    },
    {
     "name": "Tahiliani Homes",
     "logo": "logos/tahiliani-homes.webp",
     "w": 219,
     "h": 180
    },
    {
     "name": "Valaya Homes",
     "logo": "logos/valaya-home.webp",
     "w": 708,
     "h": 180
    },
    {
     "name": "Sogani by Vibhore Sogani",
     "logo": "logos/sogani.webp",
     "w": 469,
     "h": 180
    }
   ]
  },
  {
   "name": "Dining & Hospitality",
   "brands": [
    {
     "name": "Governor House",
     "logo": "logos/governor-house.webp",
     "w": 237,
     "h": 180,
     "slug": "governor-house"
    },
    {
     "name": "Tres",
     "logo": "logos/tres.webp",
     "w": 267,
     "h": 180,
     "slug": "tres"
    },
    {
     "name": "Copper Chimney",
     "logo": "logos/copper-chimney.webp",
     "w": 720,
     "h": 117
    },
    {
     "name": "L’Opéra",
     "logo": "logos/l-opera.webp",
     "w": 283,
     "h": 180,
     "slug": "lopera"
    },
    {
     "name": "BeeYoung",
     "logo": "logos/beeyoung.webp",
     "w": 480,
     "h": 180,
     "slug": "beeyoung"
    },
    {
     "name": "4700BC",
     "logo": "logos/4700bc.webp",
     "w": 168,
     "h": 180
    },
    {
     "name": "FLOW",
     "logo": "logos/flow.webp",
     "w": 226,
     "h": 180,
     "slug": "flow"
    },
    {
     "name": "Cosy Box",
     "logo": "logos/cosy-box.webp",
     "w": 102,
     "h": 180
    },
    {
     "name": "Younion",
     "logo": "logos/younion.webp",
     "w": 168,
     "h": 180
    },
    {
     "name": "Araya Bagh",
     "logo": "logos/araya-bagh.webp",
     "w": 540,
     "h": 180
    },
    {
     "name": "Punjab Grill",
     "logo": "logos/punjab-grill.webp",
     "w": 468,
     "h": 180
    },
    {
     "name": "YouMee",
     "logo": "logos/youmee.webp",
     "w": 173,
     "h": 180
    },
    {
     "name": "Zambar",
     "logo": "logos/zambar.webp",
     "w": 333,
     "h": 180
    },
    {
     "name": "The Artful Baker",
     "logo": "logos/the-artful-baker.webp",
     "w": 220,
     "h": 180
    },
    {
     "name": "The Chatter House",
     "logo": "logos/the-chatter-house.webp",
     "w": 151,
     "h": 180
    },
    {
     "name": "Louis Burger",
     "logo": "logos/louis-burger.webp",
     "w": 306,
     "h": 180
    },
    {
     "name": "San San",
     "logo": "logos/san-san.webp",
     "w": 215,
     "h": 180
    },
    {
     "name": "Indy by Q’la",
     "logo": "logos/indy-by-q-la.webp",
     "w": 263,
     "h": 180
    },
    {
     "name": "Farzi Café",
     "logo": "logos/farzi-cafe.webp",
     "w": 425,
     "h": 180
    },
    {
     "name": "Nando’s",
     "logo": "logos/nando-s.webp",
     "w": 560,
     "h": 180
    },
    {
     "name": "Diva",
     "logo": "logos/diva.webp",
     "w": 420,
     "h": 180
    },
    {
     "name": "Townhall",
     "logo": "logos/townhall.webp",
     "w": 720,
     "h": 113
    },
    {
     "name": "Papaya",
     "logo": "logos/papaya.webp",
     "w": 278,
     "h": 180
    },
    {
     "name": "Cashmir Vodka",
     "logo": "logos/cashmir-vodka.webp",
     "w": 491,
     "h": 180
    },
    {
     "name": "The Irish House",
     "logo": "logos/the-irish-house.webp",
     "w": 226,
     "h": 180
    },
    {
     "name": "Bombay Brasserie",
     "logo": "logos/bombay-brasserie.webp",
     "w": 231,
     "h": 180
    },
    {
     "name": "Uncafe",
     "logo": "logos/uncafe.webp",
     "w": 418,
     "h": 180
    },
    {
     "name": "Pope’s",
     "logo": "logos/pope-s.webp",
     "w": 387,
     "h": 180
    },
    {
     "name": "Marieta",
     "logo": "logos/marieta.webp",
     "w": 583,
     "h": 180
    },
    {
     "name": "Hendrick’s"
    },
    {
     "name": "PlushEscapes"
    }
   ]
  },
  {
   "name": "Founder & Leadership",
   "brands": [
    {
     "name": "Zorawar Kalra"
    },
    {
     "name": "Rohit Aggarwal"
    },
    {
     "name": "Udita Bansal"
    }
   ]
  }
 ],
 "awards": [
  {
   "group": "Agency",
   "items": [
    {
     "title": "Gold, Best Campaign in Fashion & Lifestyle",
     "org": "AFAQs Communicon, for TASVA × Aditya Birla Group",
     "year": "2025",
     "logo": "awards/communicon.webp"
    },
    {
     "title": "Rising PR Consultancy of the Year",
     "org": "BW Excel Awards",
     "year": "2025",
     "logo": "awards/bw-excel.webp"
    },
    {
     "title": "Silver, Best Fashion, Beauty & Lifestyle Campaign",
     "org": "ET Kaleido",
     "year": "2024",
     "logo": "awards/kaleido.webp"
    },
    {
     "title": "Incubated at IIM Bangalore",
     "org": "NSRCEL, IIM Bangalore",
     "year": "",
     "logo": "awards/iimb-nsrcel.webp"
    }
   ]
  },
  {
   "group": "Founder",
   "items": [
    {
     "title": "Emerging Entrepreneur of the Year",
     "org": "E4M Women Achievers & Summit Awards",
     "year": "2025",
     "logo": "awards/e4m-women-achievers.webp"
    },
    {
     "title": "PR 40 Under 40",
     "org": "BW Businessworld",
     "year": "2024",
     "logo": "awards/bw-pr-40u40.webp"
    },
    {
     "title": "PR & Corp Comm 40 Under 40",
     "org": "E4M",
     "year": "2023",
     "logo": "awards/e4m-40u40.webp"
    }
   ]
  },
  {
   "group": "Team",
   "items": [
    {
     "title": "30 Under 30: Sapna Gaur",
     "org": "E4M PR & Corp Comm",
     "year": "2024",
     "logo": "awards/e4m-30u30.webp"
    }
   ]
  }
 ],
 "testimonials": [
  {
   "quote": "We have been working with Apostrophe Communications for the past few years and have experienced exceptional services. Starting from their work on Tahiliani Homes to TT couture and even Tasva now, their result-oriented approach has consistently exceeded our expectations, making them a valuable team for our brands.",
   "name": "Tarun Tahiliani",
   "role": "Tarun Tahiliani · TASVA"
  },
  {
   "quote": "We’d like to congratulate Apostrophe Communications on its 6th anniversary. We’ve had a fruitful partnership and we wish you much success in the future.",
   "name": "David Abraham",
   "role": "Abraham & Thakore"
  },
  {
   "quote": "It has been a pleasure to work with Apostrophe Communications, grateful for the exceptional PR activations and experiential events curated by team. Apostrophe Communications consistently delivers outstanding results, making them an invaluable partner for Stonex. Kritika’s dedication to excellence and creativity truly sets the team apart in the industry.",
   "name": "Gaurav & Saurabh Aggarwal",
   "role": "Managing Directors, Stonex"
  },
  {
   "quote": "Congratulations to Apostrophe on its impressive six-year journey. May the coming years be filled with even greater success and memorable celebrations. Working alongside you has been a delight, we look forward to many more years of fruitful collaboration.",
   "name": "Mrunalini Rao",
   "role": "Founder and Creative Head, Mrunalini Rao"
  },
  {
   "quote": "It has been an utmost pleasure to be working with Apostrophe Communications. Their expertise has helped us elevate the brand image and build awareness, notably increasing our sales and revenue. Kritika’s leadership and contributions have been invaluable, and I highly recommend the agency.",
   "name": "Udita Bansal",
   "role": "Founder & CEO, trueBrowns"
  },
  {
   "quote": "Throughout our partnership, we have been consistently impressed by your professionalism, strategic thinking, and innovative approaches. Have always been a fan of your impeccable writing. Your ability to deliver impactful campaigns and secure influential media coverage are indeed impressive. Kudos to Kritika and her amazing team! Here’s to many more years of success and collaboration!",
   "name": "Meena Murthy Kakkar",
   "role": "Co-Founder and Principal Designer, Envisage Architects"
  }
 ],
 "offices": [
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai"
 ],
 "contact": {
  "email": "connect@apostrophecommunications.com",
  "address": "67, Lower Ground Floor, Hemkunt Colony, Greater Kailash 1, New Delhi 110048",
  "instagram": "https://www.instagram.com/apostrophe.communications/",
  "linkedin": "https://www.linkedin.com/company/apostrophe-communications/",
  "googleForm": {
   "action": "https://docs.google.com/forms/d/e/1FAIpQLSfcmaJHYnobovQ7dwMbdfcwC1kNA50OtWyDrUFw9XfMAba7RQ/formResponse",
   "fields": {
    "brand": "entry.2052753024",
    "email": "entry.169735977",
    "phone": "entry.452672743",
    "instagram": "entry.2029320662"
   }
  },
  "maps": "https://www.google.com/maps/search/?api=1&query=67%2C%20Lower%20Ground%20Floor%2C%20Hemkunt%20Colony%2C%20Greater%20Kailash%201%2C%20New%20Delhi%20110048",
  "creatorForm": {
   "action": "https://docs.google.com/forms/d/e/1FAIpQLScdUD3PRfEef_-H486T_OqavI2bB0C5kjyNDOp7MVxSiVDo9Q/formResponse",
   "fields": {
    "name": "entry.1552801654",
    "age": "entry.596705923",
    "gender": "entry.571632348",
    "city": "entry.203241394",
    "instagram": "entry.131377877",
    "niche": "entry.1152030472",
    "followers": "entry.1768223525",
    "email": "entry.1746827578",
    "phone": "entry.1400122290",
    "collabs": "entry.883639394"
   }
  }
 },
 "press": [
  {
   "name": "Vogue India",
   "logo": "press/vogue-india.webp",
   "w": 414,
   "h": 180
  },
  {
   "name": "Harper's Bazaar India",
   "logo": "press/harper-s-bazaar-india.webp",
   "w": 542,
   "h": 180
  },
  {
   "name": "Elle",
   "logo": "press/elle.webp",
   "w": 364,
   "h": 132
  },
  {
   "name": "GQ India",
   "logo": "press/gq-india.webp",
   "w": 242,
   "h": 180
  },
  {
   "name": "Grazia",
   "logo": "press/grazia.webp",
   "w": 572,
   "h": 180
  },
  {
   "name": "Architectural Digest",
   "logo": "press/architectural-digest.webp",
   "w": 239,
   "h": 180
  },
  {
   "name": "Forbes India",
   "logo": "press/forbes-india.webp",
   "w": 643,
   "h": 180
  },
  {
   "name": "Hello! India",
   "logo": "press/hello-india.webp",
   "w": 423,
   "h": 180
  },
  {
   "name": "Femina",
   "logo": "press/femina.webp",
   "w": 448,
   "h": 96
  },
  {
   "name": "Cosmopolitan",
   "logo": "press/cosmopolitan.webp",
   "w": 720,
   "h": 122
  },
  {
   "name": "Brides Today",
   "logo": "press/brides-today.webp",
   "w": 575,
   "h": 180
  },
  {
   "name": "Mint",
   "logo": "press/mint.webp",
   "w": 511,
   "h": 180
  },
  {
   "name": "Manifest",
   "logo": "press/manifest.webp",
   "w": 544,
   "h": 132
  },
  {
   "name": "The Nod",
   "logo": "press/the-nod.webp",
   "w": 272,
   "h": 180
  },
  {
   "name": "Lifestyle Asia",
   "logo": "press/lifestyle-asia.webp",
   "w": 720,
   "h": 117
  },
  {
   "name": "The Hindu",
   "logo": "press/the-hindu.webp",
   "w": 427,
   "h": 180
  },
  {
   "name": "The Economic Times",
   "logo": "press/the-economic-times.webp",
   "w": 720,
   "h": 86
  },
  {
   "name": "India Today",
   "logo": "press/india-today.webp",
   "w": 368,
   "h": 156
  },
  {
   "name": "Elle Decor",
   "logo": "press/elle-decor.webp",
   "w": 720,
   "h": 170
  },
  {
   "name": "Livingetc",
   "logo": "press/livingetc.webp",
   "w": 713,
   "h": 180
  },
  {
   "name": "Luxebook",
   "logo": "press/luxebook.webp",
   "w": 720,
   "h": 92
  },
  {
   "name": "Mansworld",
   "logo": "press/mansworld.webp",
   "w": 124,
   "h": 180
  },
  {
   "name": "Indulge",
   "logo": "press/indulge.webp",
   "w": 544,
   "h": 152
  },
  {
   "name": "BW Businessworld",
   "logo": "press/bw-businessworld.webp",
   "w": 720,
   "h": 109
  }
 ],
 "team": [
  {
   "name": "Nidhi Gupta",
   "role": "Director of Operations & Growth",
   "photo": "team/nidhi-gupta.jpg"
  },
  {
   "name": "Sapna Gaur",
   "role": "Associate Director",
   "photo": "team/sapna-gaur.jpg"
  }
 ],
 "homeBrands": [
  {
   "title": "The House of Rare",
   "subtitle": "Fashion & Lifestyle",
   "category": "fashion",
   "sticker": "stickers/house-of-rare-v2.webp",
   "sw": 598,
   "sh": 240,
   "badge": false,
   "sd": 0.095,
   "boost": 1.6
  },
  {
   "title": "Tahiliani Homes",
   "subtitle": "Interiors & Living",
   "category": "interiors",
   "sticker": "stickers/tahiliani-homes.webp",
   "sw": 244,
   "sh": 201,
   "badge": false,
   "sd": 0.069
  },
  {
   "title": "Valaya Home",
   "subtitle": "Interiors & Living",
   "category": "interiors",
   "sticker": "stickers/valaya-home.webp",
   "sw": 299,
   "sh": 76,
   "badge": false,
   "sd": 0.156
  },
  {
   "title": "Tiffany & Co.",
   "subtitle": "Luxury Retail",
   "category": "luxury",
   "sticker": "stickers/tiffany.webp",
   "sw": 520,
   "sh": 67,
   "badge": false,
   "sd": 0.202
  },
  {
   "title": "Ferragamo",
   "subtitle": "Luxury Retail",
   "category": "luxury",
   "sticker": "stickers/ferragamo.webp",
   "sw": 520,
   "sh": 62,
   "badge": false,
   "sd": 0.394
  },
  {
   "title": "DIVA",
   "subtitle": "Dining & Hospitality",
   "category": "dining",
   "sticker": "stickers/diva.webp",
   "sw": 238,
   "sh": 102,
   "badge": false,
   "sd": 0.309
  },
  {
   "title": "Araya Bagh",
   "subtitle": "Dining & Hospitality",
   "category": "dining",
   "sticker": "stickers/araya-bagh.webp",
   "sw": 342,
   "sh": 114,
   "badge": false,
   "sd": 0.383
  }
 ],
 "careers": {
  "form": "https://docs.google.com/forms/d/e/1FAIpQLSeC6Uki2Wz1O9ip8poMRjLwdIlE-rL3bR8g87NBY6x4Ayly8Q/viewform",
  "roles": [
   "Public Relations",
   "Influencer Marketing",
   "Social Media & Content",
   "Events & Experiences",
   "Client Servicing",
   "Business Development",
   "Graphic Design",
   "Internships"
  ]
 },
 "faq": [
  {
   "group": "About Apostrophe",
   "items": [
    {
     "id": "what-we-do",
     "q": "What does Apostrophe Communications do?",
     "a": "We are an award-winning PR and integrated communications agency based in New Delhi. We help luxury, fashion, lifestyle, beauty, interiors and hospitality brands get talked about by the right people, through media relations, influencer and creator partnerships, celebrity associations, launches and events, brand collaborations, and crisis and reputation management.",
     "links": [
      {
       "text": "About us",
       "href": "about.html"
      }
     ]
    },
    {
     "id": "where",
     "q": "Where are you based?",
     "a": "Our studio is at 67, Lower Ground Floor, Hemkunt Colony, Greater Kailash 1, New Delhi. We have partner offices in Mumbai, Bangalore, Hyderabad and Chennai, a network of 90+ affiliates across India, and we have run campaigns in 18+ cities.",
     "links": [
      {
       "text": "Get directions",
       "href": "contact.html"
      }
     ]
    },
    {
     "id": "clients",
     "q": "Which brands have you worked with?",
     "a": "Since 2017 we have partnered with 250+ premium Indian and global brands, including BVLGARI, Chopard, Omega, Rado, Tiffany & Co., Tarun Tahiliani, TASVA, JJ Valaya, Abraham & Thakore, Bath & Body Works, Paul Smith, Bally, Lladró and Superdry.",
     "links": [
      {
       "text": "See our case studies",
       "href": "projects.html"
      }
     ]
    },
    {
     "id": "awards",
     "q": "Has your work won awards?",
     "a": "Yes. Our TASVA × Aditya Birla Group campaign won Gold for Best Campaign in Fashion & Lifestyle at AFAQs Communicon 2025. We were named Rising PR Consultancy of the Year at the BW Excel Awards 2025, won Silver for Best Fashion, Beauty & Lifestyle Campaign at ET Kaleido 2024, and were incubated at NSRCEL, IIM Bangalore.",
     "links": [
      {
       "text": "Read the TASVA case study",
       "href": "tasva-case-study.html"
      }
     ]
    },
    {
     "id": "team",
     "q": "Who leads Apostrophe?",
     "a": "Apostrophe was founded in 2017 by Kritika Lalchandani, our Founder and CEO, who brings 17+ years in the luxury and lifestyle industry. She is an E4M Emerging Entrepreneur of the Year (2025) and a BW PR 40 Under 40 (2024). She leads alongside Nidhi Gupta, Director of Operations and Growth, and Sapna Gaur, Associate Director and an E4M 30 Under 30 honouree.",
     "links": [
      {
       "text": "Meet the team",
       "href": "about.html"
      }
     ]
    }
   ]
  },
  {
   "group": "Services",
   "items": [
    {
     "id": "services",
     "q": "What services do you offer?",
     "a": "Brand strategy, traditional and new age PR, influencer and creator partnerships, UGC creator partnerships, PR seeding campaigns, celebrity associations, brand collaborations, sponsorships, IP curation, event curation and management, and crisis and reputation management. Most brands use a mix, planned as one integrated programme."
    },
    {
     "id": "sectors",
     "q": "Which industries do you specialise in?",
     "a": "Luxury and luxury retail, fashion and couture, interiors and design, restaurants and hospitality, and alcobev. We also work across beauty, lifestyle and D2C.",
     "links": [
      {
       "text": "Luxury PR",
       "href": "luxury-pr-agency-india.html"
      },
      {
       "text": "Fashion PR",
       "href": "fashion-pr-agency-india.html"
      },
      {
       "text": "Interiors PR",
       "href": "interiors-pr-agency-india.html"
      },
      {
       "text": "Hospitality PR",
       "href": "hospitality-pr-agency-delhi.html"
      },
      {
       "text": "Alcobev PR",
       "href": "alcobev-pr-agency-india.html"
      }
     ]
    },
    {
     "id": "influencers",
     "q": "Do you run influencer and creator campaigns?",
     "a": "Yes. We plan creator programmes, UGC and PR seeding with creators of every size, from nano creators to celebrities, and match them to the brand rather than to follower counts alone. For BeeYoung, a programme built on culture, collaborations and creators generated 1.8M+ views and 27,000+ shares.",
     "links": [
      {
       "text": "Read the BeeYoung case study",
       "href": "beeyoung-case-study.html"
      }
     ]
    },
    {
     "id": "events",
     "q": "Can you manage launches and events?",
     "a": "Yes. We plan and run store openings, collection launches, media previews, private client evenings and design and fashion week moments. For the Bath & Body Works Disney Collection, the launch drove 21% of launch-day sales at DLF Promenade.",
     "links": [
      {
       "text": "Read the Bath & Body Works case study",
       "href": "bath-body-works-case-study.html"
      }
     ]
    },
    {
     "id": "celebrities",
     "q": "Do you work with celebrities?",
     "a": "Yes. Celebrity associations, appearances and celebrity dressing are part of our work for fashion, luxury and lifestyle brands, always chosen to fit the brand's audience and positioning."
    },
    {
     "id": "crisis",
     "q": "Do you handle crisis and reputation management?",
     "a": "Yes. We help brands prepare for sensitive moments, respond to them quickly and with one clear voice, and protect their reputation with media and the wider public."
    }
   ]
  },
  {
   "group": "Working With Us",
   "items": [
    {
     "id": "start",
     "q": "How do I start working with Apostrophe?",
     "a": "Send us a note through the contact page or email connect@apostrophecommunications.com. Tell us about your brand, what you are planning and your timelines. We usually reply within two working days.",
     "links": [
      {
       "text": "Contact us",
       "href": "contact.html"
      }
     ]
    },
    {
     "id": "cost",
     "q": "How much does PR cost?",
     "a": "It depends on what you need: the scope, the cities, the timelines and the mix of PR, creators and events. After a first conversation we share a proposal shaped around your brief."
    },
    {
     "id": "project-or-retainer",
     "q": "Do you take on one-off projects as well as ongoing mandates?",
     "a": "Yes. Some brands work with us on a single launch, event or campaign, while others partner with us on an ongoing basis. We will recommend what suits your goals."
    },
    {
     "id": "when",
     "q": "When should we bring a PR agency in?",
     "a": "As early as you can. Bringing us in while a launch, collection or opening is still taking shape leaves time to plan media, creators and events together, so the moment builds momentum instead of starting cold."
    },
    {
     "id": "outside-delhi",
     "q": "Do you work with brands outside Delhi, or international brands?",
     "a": "Yes. With partner offices in Mumbai, Bangalore, Hyderabad and Chennai, we run work across India, from luxury activations in Ludhiana to fashion moments in Hyderabad. Many of our clients are global houses building their presence in India."
    },
    {
     "id": "results",
     "q": "How do you measure results?",
     "a": "We agree what success looks like at the start and report against it: coverage and reach, creator views and engagement, footfall and sales where they can be tracked. For Mrunalini Rao's tenth anniversary showcase, our programme delivered 13M+ reach and ₹9.6M+ in PR value.",
     "links": [
      {
       "text": "Read the Mrunalini Rao case study",
       "href": "mrunalini-rao-case-study.html"
      }
     ]
    }
   ]
  },
  {
   "group": "Creators",
   "items": [
    {
     "id": "creators-join",
     "q": "I'm a creator. How do I work with Apostrophe?",
     "a": "Join our creator list through the Creators tab on the contact page. Share your Instagram, niche and city, and we will reach out when a brand collaboration fits.",
     "links": [
      {
       "text": "Join the creator list",
       "href": "contact.html#creators"
      }
     ]
    },
    {
     "id": "creators-size",
     "q": "Do you work with smaller creators?",
     "a": "Yes. We work with creators of every size, including those with under 10K followers. A strong niche and a genuine connection with your audience matter more to us than numbers alone."
    }
   ]
  },
  {
   "group": "Careers",
   "items": [
    {
     "id": "hiring",
     "q": "Are you hiring?",
     "a": "We hire throughout the year across public relations, influencer marketing, social media and content, events, client servicing, business development and graphic design, from interns to senior leads, in Delhi and our partner offices.",
     "links": [
      {
       "text": "See open roles",
       "href": "careers.html"
      }
     ]
    },
    {
     "id": "internships",
     "q": "Do you offer internships?",
     "a": "Yes. Apply through our careers form with your CV and the teams you are interested in. Responsibility comes early here, and interns learn across media relations, creators, events and strategy.",
     "links": [
      {
       "text": "Apply now",
       "href": "careers.html"
      }
     ]
    }
   ]
  }
 ]
};

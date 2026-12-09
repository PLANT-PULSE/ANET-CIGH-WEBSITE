/* ANET-CIGH content and photo catalogue — edit this file to update copy and image paths. */
(function (w) {
  "use strict";
  var D1 = "ANET-CIGH/DAY 1/";
  var D2 = "ANET-CIGH/DAY 2/";

  function d1(file, title) {
    return { src: D1 + file, title: title, day: "day1", alt: title };
  }
  function d2(file, title) {
    return { src: D2 + file, title: title, day: "day2", alt: title };
  }

  var day1 = [
    d1("CIGHALUMINI008.jpg", "Day 1 reception meeting — alumni in discussion"),
    d1("CIGHALUMINI021.jpg", "Day 1 reception — roundtable conversation"),
    d1("CIGHALUMINI022.jpg", "Day 1 — alumni gathering at Abokobi"),
    d1("CIGHALUMINI023.jpg", "Day 1 — welcome and fellowship"),
    d1("CIGHALUMINI040.jpg", "Day 1 — network conversations"),
    d1("CIGHALUMINI048.jpg", "Day 1 — reception meeting group"),
    d1("CIGHALUMINI051.jpg", "Day 1 — alumni engagement"),
    d1("CIGHALUMINI052.jpg", "Day 1 — closing moments of the reception")
  ];

  var day2 = [
    d2("ANetGH011.jpg", "Day 2 report presentations — working session"),
    d2("ANetGH012.jpg", "Day 2 — delegates at the presentation table"),
    d2("ANetGH013.jpg", "Day 2 — notes and discussion"),
    d2("ANetGH014.jpg", "Day 2 — leadership presentations"),
    d2("ANetGH015.jpg", "Day 2 — report review"),
    d2("ANetGH061.jpg", "Day 2 — audience during presentations"),
    d2("ANetGH062.jpg", "Day 2 — focused listening"),
    d2("ANetGH063.jpg", "Day 2 — handover programme"),
    d2("ANetGH086.jpg", "Day 2 — plenary session"),
    d2("ANetGH090.jpg", "Day 2 — speakers and delegates"),
    d2("ANetGH100.jpg", "Day 2 — formal presentations"),
    d2("ANetGH108.jpg", "Day 2 — hall at Abokobi-Accra"),
    d2("ANetGH109.jpg", "Day 2 — alumni leadership"),
    d2("ANetGH110.jpg", "Day 2 — programme proceedings"),
    d2("ANetGH113.jpg", "Day 2 — report delivery"),
    d2("ANetGH205.jpg", "Day 2 — networking between sessions"),
    d2("ANetGH351.jpg", "Day 2 — group photograph"),
    d2("ANetGH352.jpg", "Day 2 — official handover gathering"),
    d2("ANetGH355.jpg", "Day 2 — delegates together"),
    d2("ANetGH357.jpg", "Day 2 — celebration of the network"),
    d2("ANetGH399.jpg", "Day 2 — closing remarks"),
    d2("ANetGH400.jpg", "Day 2 — alumni community"),
    d2("ANetGH401.jpg", "Day 2 — Transformed to Impact"),
    d2("ANetGH441.jpg", "Day 2 — official handover at Abokobi-Accra")
  ];

  var all = day1.concat(day2);

  /* Featured carousel: 10 photographs spanning both days */
  var carousel = [
    day1[0], day1[1], day1[4], day1[5], day1[6],
    day2[0], day2[10], day2[11], day2[16], day2[23]
  ];

  w.ANET = {
    year: 2026,
    event: "Official Handover 2027 · Abokobi-Accra",
    images: { day1: day1, day2: day2, all: all, carousel: carousel },
    pick: function (i) {
      return all[i % all.length].src;
    },
    news: [
      { id: "n1", title: "ANET-CIGH launches its TVET and skills agenda", cat: "Announcements", author: "TVET Office", date: "2026-12-01", featured: true, image: day2[0].src, excerpt: "The Office of the National TVET Coordinator has presented a strategic framework to the Board.", body: "The Office of the National TVET Coordinator has presented a framework of digital and practical initiatives to the Board. The aim is to help alumni gain skills, find work, win contracts and build sustainable businesses.\n\nDraft content: replace this article with the approved announcement." },
      { id: "n2", title: "Call for alumni skills registration", cat: "Programme updates", author: "TVET Office", date: "2026-11-20", image: day1[0].src, excerpt: "Alumni will be invited to share their skills, qualifications and business interests.", body: "A consent-based skills database will help match alumni to jobs, training, mentors and contracts. Registration details will be published once approved.\n\nDraft content." },
      { id: "n3", title: "Official handover gathering at Abokobi-Accra", cat: "Alumni Meetings", author: "Communications", date: "2026-10-18", image: day2[16].src, excerpt: "Alumni convened at Abokobi for the official handover programme — Transformed to Impact.", body: "Delegates from across the network gathered at Abokobi-Accra for reception meetings, report presentations and the official handover.\n\nReplace this draft with the approved communique." },
      { id: "n4", title: "Partnership opportunities open to employers", cat: "Partnership news", author: "Communications", date: "2026-10-05", image: day2[10].src, excerpt: "Organisations seeking skilled people can now enquire about partnering with ANET-CIGH.", body: "Companies, training institutions and development partners can submit an enquiry through the partnerships page.\n\nDraft content." }
    ],
    events: [
      { id: "e1", title: "National alumni skills forum", date: "2027-02-14", time: "10:00", venue: "To be confirmed", type: "Conferences and workshops", image: day2[11].src, desc: "A national gathering on skills, employment and enterprise." },
      { id: "e2", title: "Business readiness clinic", date: "2027-03-20", time: "09:00", venue: "Online", type: "Training sessions", image: day1[4].src, desc: "Practical guidance on registration, bookkeeping, pricing and tenders." },
      { id: "e3", title: "Alumni Teaching Alumni: first session", date: "2027-04-10", time: "15:00", venue: "Online", type: "Training sessions", image: day2[1].src, desc: "Experienced alumni share practical knowledge." },
      { id: "e4", title: "Official handover at Abokobi-Accra", date: "2026-09-12", time: "11:00", venue: "Abokobi, Accra", type: "National alumni meetings", image: day2[23].src, desc: "Reception, report presentations and official handover of the network." }
    ],
    programmes: [
      { id: "p1", title: "Skills-to-Employment and Contract Facilitation", cat: "Employment and Career Development", image: day2[0].src, short: "Helping qualified alumni reach employers, contracts and professional opportunities.", problem: "Skilled alumni often lack access to the organisations that need them.", objectives: "Match alumni to jobs and contracts; prepare profiles, quotations and portfolios.", who: "Alumni with technical, vocational or professional skills.", activities: "Career and contract-matching sessions; employer relationships; referral tracking.", outcomes: "More alumni employed and more contracts won.", status: "Proposed. Pending Board approval." },
      { id: "p2", title: "Enterprise and Business Readiness Clinics", cat: "Entrepreneurship and Business Development", image: day1[5].src, short: "Quarterly clinics that prepare alumni businesses to grow and win contracts.", problem: "Good products and services often lack registration, records and documentation.", objectives: "Formalise businesses and prepare them for corporate clients.", who: "Alumni business owners.", activities: "Clinics on registration, tax, bookkeeping, pricing, quotations and tenders.", outcomes: "More formal, competitive alumni businesses.", status: "Proposed. Pending Board approval." },
      { id: "p3", title: "Alumni Teaching Alumni", cat: "Mentorship and Networking", image: day1[0].src, short: "Experienced alumni share practical knowledge through short learning sessions.", problem: "External training is costly and the alumni’s own expertise is underused.", objectives: "Transfer practical knowledge and pair newer alumni with mentors.", who: "All alumni.", activities: "Monthly or quarterly sessions, physical or virtual.", outcomes: "Lower training costs and stronger cross-cluster links.", status: "Proposed. Pending Board approval." },
      { id: "p4", title: "Digital Visibility and Content Creation", cat: "Digital Skills and Innovation", image: day2[1].src, short: "Hands-on workshops on social media, photography, video and branding.", problem: "Many alumni businesses cannot reach customers online.", objectives: "Build practical marketing and branding skills.", who: "Alumni entrepreneurs and professionals.", activities: "Workshops on Facebook, TikTok, Instagram, WhatsApp Business and LinkedIn.", outcomes: "More visibility and customers.", status: "Proposed. Pending Board approval." },
      { id: "p5", title: "Industrial Visits and Industry Exposure", cat: "Skills Development", image: day2[16].src, short: "Periodic visits that connect alumni to real workplaces and mentors.", problem: "Alumni may lack exposure to how established industries operate.", objectives: "Build industry knowledge and private-sector links.", who: "Alumni with technical and vocational interests.", activities: "Organised visits, interaction sessions, follow-up on internships.", outcomes: "Internships, mentorship and skills-gap insight.", status: "Proposed. Pending Board approval." },
      { id: "p6", title: "Alumni Community Service", cat: "Community Development", image: day1[7].src, short: "Alumni apply their skills to support the communities around them.", problem: "Community needs and alumni skills are rarely connected.", objectives: "Channel alumni expertise into community projects.", who: "All alumni.", activities: "To be defined by the National Executive.", outcomes: "Draft content.", status: "Concept. To be defined." }
    ],
    leaders: [
      { id: "l1", name: "Name to be confirmed", role: "National President", bio: "Draft profile. Replace with the approved biography.", resp: "Overall leadership of the association.", image: day2[13].src },
      { id: "l2", name: "Name to be confirmed", role: "National TVET Coordinator", bio: "Draft profile. Replace with the approved biography.", resp: "Opportunity identification, partnerships, training and mentorship coordination.", image: day2[0].src },
      { id: "l3", name: "Name to be confirmed", role: "General Secretary", bio: "Draft profile. Replace with the approved biography.", resp: "Administration and records.", image: day2[14].src }
    ],
    stories: [
      { id: "s1", name: "Sample alumnus: electrician", bg: "Trained in electrical installation.", story: "Sample story showing the format: background, challenge, journey and achievement. Replace with an authentic story.", image: day1[1].src },
      { id: "s2", name: "Sample alumna: fashion designer", bg: "Runs a small fashion business.", story: "Sample story. Replace with an authentic story.", image: day1[3].src },
      { id: "s3", name: "Sample alumnus: caterer", bg: "Started a catering business.", story: "Sample story. Replace with an authentic story.", image: day2[15].src }
    ],
    resources: [
      { id: "r1", title: "TVET strategic framework (draft)", cat: "Strategic Plans", date: "2026-12-01", type: "PDF", desc: "Overview of the proposed initiatives.", url: "" },
      { id: "r2", title: "Newsletter template", cat: "Newsletters", date: "2026-11-01", type: "PDF", desc: "Sample entry. Publish approved documents only.", url: "" }
    ],
    skills: ["Electrical installation", "Fashion and garment production", "Welding and fabrication", "ICT and software development", "Catering and hospitality", "Construction", "Agriculture and agribusiness", "Automotive technology", "Renewable energy"],
    focus: [
      ["Technical and Vocational Education", "Pathways into certified technical skills and apprenticeships."],
      ["Entrepreneurship", "Clinics, mentorship and market links for alumni businesses."],
      ["Employment and Careers", "Job, contract and internship facilitation for qualified alumni."],
      ["Mentorship and Networking", "Peer learning and mentor pairing across clusters."],
      ["Community Development", "Alumni skills applied to the needs of local communities."],
      ["Digital Skills and Innovation", "Practical digital, content and marketing skills."]
    ]
  };
})(window);

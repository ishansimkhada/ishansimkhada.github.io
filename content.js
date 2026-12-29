/* =====================================================================
   EDIT YOUR WEBSITE HERE
   Everything written on the site lives in this one file.
   - Change any text between the quotes "like this".
   - To add an item, copy one block { ... }, paste it below, and edit it.
   - Keep the commas between items.
   - Save (on GitHub: "Commit changes") and the site updates in about a minute.
   ===================================================================== */

const SITE = {
  name: "Ishan Simkhada",
  tagline: "One Piece has changed my life",
  intro: "Civil engineering student at Pulchowk Campus, building toward engineering and project management.",
  fields: ["Engineering", "Sustainability", "Construction"],
  photo: "img/hero-cutout.png",
  aboutPhoto: "img/about.jpg",
  shortAbout: "I’m Ishan Simkhada, someone who is always exploring life through experiences. I enjoy cooking and baking, swimming, music, and anime, and I like trying new things just out of curiosity and for the joy of learning along the way.",
  email: "ishan.simkhada11@gmail.com",
  location: "Kathmandu, Nepal",
  socials: [
    { label: "LinkedIn", handle: "ishaanchamp101", url: "https://www.linkedin.com/in/ishaanchamp101/" },
    { label: "Instagram", handle: "ishaanchamp101", url: "https://instagram.com/ishaanchamp101" },
    { label: "Facebook", handle: "ishaanchamp101", url: "https://facebook.com/ishaanchamp101" },
    { label: "TikTok", handle: "@ishaanchamp101", url: "https://www.tiktok.com/@ishaanchamp101" }
  ]
};

/* One line from the logbook opens each page. Replace with your own favourites. */
const QUOTES = {
  home: "Every great voyage starts with someone stubborn enough to say: I’m going.",
  about: "You don’t need the whole map. You need a crew, a direction, and the nerve to keep sailing.",
  education: "Every island you leave behind teaches you something you needed for the next one.",
  projects: "Build the ship with what you have, and keep fixing it while it sails.",
  research: "A storm you have measured is a storm you can sail through.",
  involvements: "Nobody reaches the far sea alone. Find your crew, then stand up for them.",
  work: "Teaching someone to steer is the fastest way to learn the wheel yourself.",
  certificates: "Treasure isn’t only what you carry home. It’s who you became on the way.",
  recipes: "A crew that eats well sails far.",
  gadgets: "Know your tools before the wind picks up.",
  contact: "The horizon is wide and there’s room on deck. Come aboard.",
  shorts: "Ask why the mast bends before you ask how tall to build it.",
  shaketest: "Any ship looks strong in the harbour. The sea is the real test."
};

const ABOUT = [
  "I’m Ishan Simkhada, and I like to think of myself as someone who is always exploring. Some days you will find me cooking or baking something random I came across; other days I am swimming, watching anime, or just listening to music of every kind and playing the keyboard or guitar.",
  "Alongside that, I am a civil engineering student with a strong interest in project management, sustainability, disaster risk reduction, structural analysis, and transportation engineering. I enjoy understanding how engineering systems connect in the real world and how practical solutions can create more resilient and sustainable communities."
];
/* LANGUAGES: level is a percent (0–100). Change the numbers or labels any time. */
const LANGUAGES = [
  { name: "Nepali", level: 100, label: "Native" },
  { name: "English", level: 95, label: "Fluent" },
  { name: "Hindi", level: 70, label: "Conversational" },
  { name: "Japanese", level: 65, label: "Conversational, still learning" },
  { name: "Spanish", level: 25, label: "Basic" }
];
QUOTES.languages = "Every new language is another sea you can sail.";

const SOFTWARE = ["AutoCAD", "ETABS", "HEC-RAS", "ArcGIS", "QGIS", "PTV Vissim", "Blender", "GeoStudio", "DIANA"];

const PUSH = [
  { title: "Studying at Pulchowk", photo: "img/push-pulchowk.jpg", text: "Where engineering stopped being theory and became a way of thinking." },
  { title: "Sustainability Solutions’ Mentorship", photo: "img/push-mentorship.jpg", text: "Showed me sustainability can be a career, not just a cause." },
  { title: "Working with SENSE team", photo: "img/push-sense.jpg", text: "Building nature-based solutions on real sites, with real communities." },
  { title: "OMLAS Fellowship", photo: "img/push-omlas.jpg", text: "Pushed me to lead with purpose and think beyond my own field." },
  { title: "SEDS Family", photo: "img/push-seds.jpg", text: "The people who kept my curiosity pointed at the stars." },
  { title: "EWB Team", photo: "img/push-ewb.jpg", text: "Taught me that engineering is ultimately about people." },
  { title: "Being a teacher", photo: "img/push-teacher.jpg", text: "Explaining science to students made me understand it better myself." },
  { title: "Team FUJITA", photo: "img/push-fujita.jpg", text: "A first look at how big projects come together, and where I want to grow." }
];

const EDUCATION = [
  { school: "Institute of Engineering, Pulchowk Campus", level: "Bachelor’s in Civil Engineering", years: "2023 – 2027", result: "Entrance Rank - 25", photo: "img/edu-ioe.jpg" },
  { school: "Kathmandu Model College", level: "Grade 11 to Grade 12", years: "2021 – 2023", result: "Grade 11 GPA 4.0 · Grade 12 GPA 3.77", photo: "img/edu-kmc.jpg" },
  { school: "Shree Mansingh Dharma Sec. School", level: "Grade 8 to Grade 10", years: "2017 – 2020", result: "SEE GPA 4.0", photo: "img/edu-mansingh.jpg" },
  { school: "Kathmandu Shikshyalaya Sec. School (Creme Learning Ambience School)", level: "Grade 2 to Grade 7", years: "2012 – 2017", result: "", photo: "img/edu-shikshyalaya.jpg" },
{ school: "Gurukul Public Secondary School", level: "Nursery to UKG", years: "2008 – 2011", result: "", photo: "img/edu-gurukul.jpg" }
];

const PROJECTS = [
  /* Projects with a "page" block also show on the Engineering Projects page.
   kind: "design" puts a project under "Designed in software"; leave it out for "Built on site". */
  { kind: "design", title: "Glacial Lake Outburst Flood Modelling", org: "Portfolio project · HEC-RAS 2D, QGIS, Python", text: "What-if 2D flood models of two of Nepal’s riskiest glacial lakes, Thulagi in Manang and Tsho Rolpa in Rolwaling: how big the flood could be, how fast it reaches the villages below, and which buildings, roads and bridges lie in its path.", tags: ["Flood hazard", "HEC-RAS", "GIS"],
    photos: [
      { src: "img/projects/glof-thulagi-flood-maps.jpg", cap: "Thulagi, 20 m breach: maximum depth, velocity and arrival time down to Tal" },
      { src: "img/projects/glof-thulagi-hydrographs.jpg", cap: "Thulagi: flood peaks for 10, 20 and 30 m breaches, checked against Maskey et al. 2020" },
      { src: "img/projects/glof-thulagi-exposure.jpg", cap: "Thulagi: buildings by flood hazard class, 20 m breach" }],
    page: { id: "glof", pill: "STORM WATCH", homeStats: [2, 3], lead: "A glacial lake outburst flood (GLOF) happens when the loose moraine holding back a glacial lake gives way. I built 2D flood models for two lakes to answer three plain questions: how much water comes out, how fast it reaches people, and what is in its way.",
      stats: [["2", "glacial lakes modelled"], ["17", "flood runs in HEC-RAS 2D"], ["53 min", "until a Thulagi flood reaches Dharapani"], ["48 min", "until a Tsho Rolpa flood reaches Beding"]],
      parts: [
        { h: "Thulagi Lake, Manang", text: "Thulagi sits at about 4,040 m and grew from 0.89 km² in 2016 to about 1.02 km² today. If its moraine broke, the water would run 14 km down the Dona Khola to Dharapani, then through the Marsyangdi gorge to Tal. I modelled 10, 20 and 30 m breaches plus a rougher valley, a higher freeboard, a slow breach and a larger lake.",
          table: { head: ["", "10 m breach", "20 m breach", "30 m breach"], rows: [["Peak leaving the lake", "2,046 m³/s", "5,492 m³/s", "9,726 m³/s"], ["Reaches Dharapani", "77 min", "53 min", "42 min"], ["Peak at Tal, 21 km away", "1,667 m³/s", "4,924 m³/s", "8,815 m³/s"], ["Buildings flooded (of 342 mapped)", "86", "162", "177"]] },
          figs: [0, 1, 2] },
        { h: "Tsho Rolpa, Rolwaling", text: "Tsho Rolpa is ranked among Nepal’s most dangerous glacial lakes and holds about 86 million m³ of water (2009 survey). The model runs 46 km down the Rolwaling and Tamakoshi valleys to just below Singati, on 17,014 cells. I ran eight scenarios, then tested the method on the real 1985 Dig Tsho flood before trusting it.",
          table: { head: ["", "10 m breach", "20 m breach", "30 m breach"], rows: [["Peak leaving the lake", "2,546 m³/s", "7,047 m³/s", "12,566 m³/s"], ["Reaches Beding", "71 min", "48 min", "38 min"], ["Reaches Singati", "181 min", "136 min", "114 min"], ["Buildings flooded (of 1,001 mapped)", "198", "402", "529"]] },
          list: ["The 48 minutes to Beding for a 20 m breach matches ICIMOD’s published 47 minutes.", "On the 1985 Dig Tsho flood, nothing tuned, the model came within 5 % of the published peak estimate 7 km downstream and inside the published 30 to 60 minute travel time.", "Satellite images show the lake growing from 1.58 km² in 2017 to 1.65 km² in 2026."] },
        { h: "How I built it", list: ["Breach floods from the Froehlich (2008) equations for 10, 20 and 30 m breaches.", "Terrain from the Copernicus 30 m elevation model, with the river channel and false radar pits repaired.", "2D unsteady flow in HEC-RAS, with roughness, time step and breach speed tested for sensitivity.", "Buildings, roads and bridges from OpenStreetMap, overlaid in QGIS and Python."] },
        { h: "Honest limits", text: "These are what-if hazard studies for planning, not forecasts that a lake will fail. The 30 m satellite terrain is coarse for gorges a few tens of metres wide, and the models carry clear water, not debris. Breach models based on moraine erosion give larger Tsho Rolpa floods than the ones shown here." }
      ],
      tools: ["HEC-RAS 7.0", "QGIS", "Google Earth Engine", "Python", "Copernicus GLO-30", "OpenStreetMap"] } },

  { kind: "design", title: "Four-Storey House Design, Kathmandu", org: "Architectural design · Blender, CAD drawings", text: "Plans, elevations, sections, interiors and a 3D walk-through for a real house on a 2,098 sq ft Kathmandu plot: two rental floors below, two family floors above, and the top floor arranged to catch the sun past the tall building on the south.", tags: ["Architecture", "Interior design", "3D modelling"],
    photos: [
      { src: "img/projects/house-overview.jpg", cap: "Ground floor cut open: rental rooms, parking and the stair" },
      { src: "img/projects/house-top-living.jpg", cap: "Top floor living room" },
      { src: "img/projects/house-dwg-ground-plan.png", cap: "Ground floor plan (sheet A-02)" },
      { src: "img/projects/house-dwg-north-elevation.png", cap: "North elevation, road side (sheet A-07)" }],
    video: { src: "media/house-tour.mp4", poster: "media/house-tour.jpg", caption: "3D walk-through of the house, floor by floor" },
    page: { id: "house", pill: "THE SHIPWRIGHT’S PLANS", lead: "A design for a real four-storey house, from the site plan to the cushions. I followed the owner’s brief and planned layout, then worked out the floors, drew the full sheet set and built the whole house in 3D in Blender, inside and out.",
      stats: [["2,098 sq ft", "plot (195 m²)"], ["4,063 sq ft", "built over four floors"], ["18", "drawing sheets"], ["45 ft", "to the high roof"]],
      parts: [
        { h: "The brief", list: ["Ground floor: rental, three lockable rooms, a kitchen and covered car parking.", "First floor: rental, four lockable rooms and a kitchen, for separate tenants.", "Second floor: family bedrooms, with a large bath and tub.", "Top floor: full living room, kitchen with dining, a puja and bhajan room, and a sun terrace.", "About 5 ft clear on every side, and as much sun as possible past the 42 ft building on the south."] },
        { h: "Drawings", text: "Site plan, four floor plans, roof plan, four elevations, two sections, door and window schedules and elevations for each floor. Section A-A is drawn with the winter sun angle to check light reaches the top floor.", figs: [2, 4, 3, 5], pdf: { href: "docs/house-drawings.pdf", label: "Open all 18 sheets (PDF)" } },
        { h: "3D walk-through", video: true },
        { h: "Interiors", text: "The rental floors are kept plain and easy to maintain. The family floors get warmer materials, marble, timber slats, brass fittings and layered lighting.", figs: [1, 6, 7, 8, 0, 9] },
        { h: "Before it gets built", text: "These are concept drawings. Structure, soil, services and municipal approval need a licensed engineer or architect, and bylaws can ask for wider setbacks on buildings above 10 m." }
      ],
      extra: [
        { src: "img/projects/house-dwg-top-plan.png", cap: "Top floor plan (sheet A-05)" },
        { src: "img/projects/house-dwg-section-sun.png", cap: "Section A-A with the winter sun (sheet A-11)" },
        { src: "img/projects/house-top-kitchen-dining.jpg", cap: "Top floor kitchen and dining" },
        { src: "img/projects/house-puja-bhajan.jpg", cap: "Puja and bhajan room" },
        { src: "img/projects/house-bath.jpg", cap: "Second floor bath with tub" },
        { src: "img/projects/house-road-gates.jpg", cap: "Road, gates and parking" }],
      tools: ["Blender", "CAD drawings (DXF)", "Python"] } },

  { kind: "design", title: "Satdobato Chowk Traffic Microsimulation", org: "Transportation project · PTV Vissim", text: "A calibrated microsimulation of one of Lalitpur’s busiest junctions, built from OpenStreetMap and published traffic counts. It matches the field counts on 11 of 14 turning movements and shows the Godawari approach as the place the junction jams.", tags: ["Traffic engineering", "Vissim", "Calibration"],
    photos: [{ src: "img/projects/satdobato-3d-replay.jpg", cap: "3D replay of one simulated morning-peak run in Vissim" }],
    page: { id: "satdobato", pill: "CHARTING THE CROSSROADS", lead: "Satdobato Chowk, where the Ring Road meets the Lagankhel and Godawari roads, has more published traffic data than any other junction in the Valley. That let me build a Vissim model on one set of counts and check it on a second, independent set.",
      stats: [["11 of 14", "turning movements match the counts"], ["91 %", "of flows by vehicle type match"], ["102 s", "mean delay per vehicle (LOS F)"], ["68 %", "of vehicles are motorcycles"]],
      link: { href: "projects/satdobato-3d/index.html", label: "Watch the 3D replay of a simulated morning peak" },
      parts: [
        { h: "How the model was built", figs: [0], list: ["Road geometry traced from OpenStreetMap, about 400 m on each approach, left-hand traffic, with the Ring Road’s main and service lanes.", "14 turning movements split into motorcycles, cars, microbuses and trucks, from Gautam et al. (2025).", "The 330 s four-phase police signal plan, with free left turns that give way where they merge.", "Driver behaviour from published Kathmandu calibration, plus settings that let motorcycles filter through gaps."] },
        { h: "What it shows", table: { head: ["", "Calibration counts", "Independent check"], rows: [["Movements with GEH under 5", "11 of 14", "11 of 14"], ["Flows by vehicle type with GEH under 5", "91 %", "89 %"], ["Mean delay per vehicle", "102 s", "106 s"]] }, text: "GEH is the standard test of whether simulated counts match observed ones; under 5 counts as a match. The three movements that miss all leave the Godawari road, which the model passes at about two thirds of the counted flow." },
        { h: "Honest limits", text: "The Student licence stops each run at 600 s, so queues never grow to their full peak-hour length and are reported as a check, not proof. Which signal phase serves which road is my assumption from the volumes. The next step is to time the real Godawari green and lane use on site." }
      ],
      tools: ["PTV Vissim", "Python", "OpenStreetMap"] } },

  { kind: "design", title: "Seismic Retrofit Design of a Kathmandu Condominium", org: "Structural design project · ETABS, Python, NBC 105:2025", text: "A check of a real Kathmandu condominium against Nepal’s 2025 seismic code, followed by the design of two ways to strengthen it. Python drove ETABS for every model, so each change reran in minutes.", tags: ["Structural design", "Earthquake engineering", "ETABS"],
    page: { id: "retrofit", pill: "STRENGTHENING THE HULL", homeStats: [2, 3], homePanel: ["6.07 %", "storey drift before the retrofit, against a 2.5 % limit in NBC 105:2025"], lead: "The building is a real condominium studied by Malla et al. (2019). I modelled it in ETABS from that published data, checked it against NBC 105:2025, found it far too flexible, and designed two retrofit schemes that bring it within the code.",
      stats: [["6.07 %", "storey drift before the retrofit"], ["2.5 %", "drift limit in NBC 105:2025"], ["5", "retrofit options screened"], ["NPR 9.57 M", "indicative cost of the chosen scheme"]],
      parts: [
        { h: "What I did", list: ["Built the existing building in ETABS from published data, with cracked concrete and the code’s seismic loads.", "Screened five retrofit options, then took two through two rounds of design: A4 with new concrete walls and C4 with steel braces.", "Both pass every drift and member check. A4 comes out about 20 % cheaper than the braces.", "Sized the new members: 757 × 757 mm jacketed columns with twenty 32 mm bars, and 250 mm walls with 12 mm bars at 150 mm vertical and 175 mm horizontal on both faces."] },
        { h: "What came out of it", list: ["A CAD sheet with plans and elevations of both schemes and 1:10 reinforcement details.", "3D models of the building with each retrofit.", "A narrated 22-minute explainer of every step, input and result.", "An Excel data register and the Python scripts that build and run the ETABS models."] },
        { h: "Honest limits", text: "The full drawings of the building aren’t public, so the frame is simplified to a regular grid, and the model is more flexible than the building’s measured period suggests (1.33 s against 0.588 s). The reinforcement is preliminary: anchorage, laps and the new footings still need detailing. This is a student design study, not for construction." }
      ],
      tools: ["ETABS", "Python", "NBC 105:2025", "AutoCAD (DXF)"] } },

  { title: "Floating Wetland System", org: "SENSE Nepal", text: "Design and construction of an artificial floating wetland for water treatment and biodiversity enhancement. Developed without concrete or plastic materials while maintaining buoyancy, using a community-engaged, nature-based approach.", tags: ["Water treatment", "Biodiversity", "Sustainable design"],
    photos: ["img/projects/ftw-on-lake.jpg", "img/projects/ftw-bamboo-build.jpg", "img/projects/ftw-bamboo-frame.jpg", "img/projects/ftw-plants.jpg"],
    video: { src: "media/taudaha-wetland.mp4", poster: "media/taudaha-wetland.jpg", caption: "Floating treatment wetland at Taudaha, built with the community" } },
  { title: "Community-Led Floating Islands", org: "EGIS Team up for Climate Challenge, Italy", text: "AquaRevive Nepal: restoring urban waterways through community-led floating islands. Competed internationally, placing 5th among global teams.", tags: ["Climate action", "Urban waterways", "International"],
    photos: [
      { src: "img/projects/aquarevive-taudaha.jpg", cap: "Taudaha Lake, our pilot site" },
      { src: "img/projects/aquarevive-bamboo-haul.jpg", cap: "Hauling bamboo for the floating frame" },
      { src: "img/projects/aquarevive-community.jpg", cap: "Building with the community" },
      { src: "img/projects/aquarevive-team-up.jpg", cap: "Fondation Egis Team Up for Climate 2026" },
      { src: "img/projects/aquarevive-mentoring-session.jpg", cap: "Online mentoring session with makesense and Egis" },
      { src: "img/projects/aquarevive-mentor-call.jpg", cap: "One-to-one call with a mentor" },
      { src: "img/projects/aquarevive-next-steps.jpg", cap: "Speed mentoring: next steps toward the final pitch" },
      { src: "img/projects/aquarevive-pitch-call.jpg", cap: "Final pitch day" },
      { src: "img/projects/aquarevive-slide-idea.jpg", cap: "Pitch slide: how a floating treatment wetland cleans water" },
      { src: "img/projects/aquarevive-slide-solution.jpg", cap: "Pitch slide: costs, CAD model and impacts" },
      { src: "img/projects/aquarevive-slide-plan.jpg", cap: "Pitch slide: APPA action plan and scale-up map" }] },
  { title: "Rain Garden Project", org: "SENSE Nepal, Jugal School, Kapan", text: "Supervised planning and implementation of a rain garden as a nature-based stormwater management solution. Guided students and stakeholders on site layout, drainage pathways, and maintenance.", tags: ["Stormwater management", "Community", "Education"],
    photos: [
      { src: "img/projects/raingarden-cross-section.svg", cap: "Typical cross-section: mulch, planting soil, sand and compost filter, gravel with a percolation drum and perforated underdrain" },
      { src: "img/projects/raingarden-session-intro.jpg", cap: "Rain garden session for students" },
      { src: "img/projects/raingarden-session-design.jpg", cap: "Explaining the design layers" },
      { src: "img/projects/raingarden-school-build.jpg", cap: "Edging and drainage channel under construction" },
      { src: "img/projects/raingarden-school-planted.jpg", cap: "Freshly planted rain garden at the school" },
      { src: "img/projects/raingarden-school-drain.jpg", cap: "Perforated pipe bedded in gravel along the wall" },
      { src: "img/projects/raingarden-site-terraces.jpg", cap: "Terraced site holding rainwater" },
      { src: "img/projects/raingarden-site-steps.jpg", cap: "Site visit: terraces beside the steps" },
      { src: "img/projects/raingarden-site-channel.jpg", cap: "Vegetated channel slowing runoff" },
      { src: "img/projects/raingarden-site-wall.jpg", cap: "Retaining wall and outlet pipes" }] },
  { title: "Project Prabaha", org: "Engineers Without Borders, Pulchowk", text: "Supervised the planning and implementation of a sanitary pad vending machine at Shree Mansingh Dharma Secondary School, supporting menstrual equity.", tags: ["Social impact", "Community development", "Inclusion"],
    photos: [
      { src: "img/projects/prabaha-01.jpg", cap: "Installing the sanitary pad vending machine with the school" },
      { src: "img/projects/prabaha-02.jpg", cap: "Team EWB Pulchowk, Soch Ko Udaan and Pad2Go with the school staff" },
      { src: "img/projects/prabaha-03.jpg", cap: "Marking the date of Project Prabaha at Mansingh Dharma School" },
      { src: "img/projects/prabaha-04.jpg", cap: "Session with students of grades 7 to 10" },
      { src: "img/projects/prabaha-05.jpg", cap: "A full hall for the awareness session" },
      { src: "img/projects/prabaha-06.jpg", cap: "Students raising questions" },
      { src: "img/projects/prabaha-07.jpg", cap: "Breaking the silence around menstruation" },
      { src: "img/projects/prabaha-08.jpg", cap: "Smiles after the session" },
      { src: "img/projects/prabaha-09.jpg", cap: "Listening in" },
      { src: "img/projects/prabaha-10.jpg", cap: "Hands up for the quiz" }] }
];

const RESEARCH = [
  { title: "Development of Fragility Curve for Un-reinforced Rubble Stone Nepali Masonry Buildings under Floods", org: "Pulchowk Campus", status: "Final year project, ongoing" },
  { title: "Solar-Powered Edge-AI Smart Irrigation with Landslide Risk Monitoring for Nepal’s Terrace Farms", org: "Pulchowk Campus", status: "IEEE YESIST 12 Nepal Prelims 2026, TerraGuardians" },
  { title: "Feasibility of Solid Waste Incineration in Developing Countries: A Systematic Review", org: "Pulchowk Campus", status: "Systematic review, ongoing" },
  { title: "Familiarity and Comprehension of Road Traffic Signs among Drivers and Pedestrians in Nepal", org: "Research collaboration", status: "Data collection, SOTEN" }
];

const INVOLVEMENTS = [
  { role: "Trailblazer", name: "Nagraj Trail Blazers Fellowship Program", org: "SENSE Nepal", years: "2025 – 2027" },
  { role: "Mentee", name: "Sustainability Mentorship Program", org: "Sustainability Solutions", years: "2024 – 2025" },
  { role: "Sponsorship Lead", name: "EWB Pulchowk", org: "Engineers Without Borders", years: "2023 – 2026" },
  { role: "Graphics Designer", name: "SEDS Pulchowk", org: "Students for Exploration and Development of Space", years: "2023 – 2025" },
  { role: "Technical Lead", name: "MAPS Pulchowk", org: "Mathematics and Physics Society", years: "2024 – 2025" },
  { role: "Executive", name: "KAES", org: "KMC Alumni Engineering Sector", years: "2024 – 2025" },
  { role: "General Member", name: "PMCARC", org: "Pulchowk Music Club and Research Center", years: "2023 – 2024" },
  { role: "General Member", name: "PDC", org: "Pulchowk Dance Club", years: "2023 – 2025" },
  { role: "General Member", name: "KVLC", org: "Kathmandu Valley Leo Club", years: "2024 – 2025" },
  { role: "General Member", name: "CliMates Nepal", org: "", years: "2026 – Present" },
  { role: "Fellow", name: "OMLAS", org: "One Million Leaders of Asia", years: "2025 – 2026" },
  { role: "School President", name: "CWIN", org: "Child Workers in Nepal", years: "2018 – 2020" },
  { role: "Student", name: "Japanese Language Training", org: "LeadX Nepal (Connect Job/ Fourth Valley Concierge)", years: "2026 – Present" }
];

/* Each role can list one or more places. */
const WORK = [
  { role: "Lecturer of Science", places: [["Him Rashmi High School", "Secondary level", "2025 – 2026"]] },
  { role: "Lecturer of Maths", places: [["Shree Mansingh Dharma Secondary School", "Secondary Level", "2023 – 2024"], ["Bal Uddhar Sec. School", "+2 Level", "2023 – 2024"]] },
  { role: "Site Engineer", places: [["Fujita Corporation", "2028 onwards", "(Placement secured in third year of Bachelor’s)"]] }
];
const WORK_PHOTOS = ["img/work-assembly.jpg", "img/work-classroom.jpg", "img/work-award.jpg"];

/* CERTIFICATES
   pdf:     the file inside the "certs" folder (or any web link)
   image:   the preview picture inside "img/certs" (leave "" if none)
   verify:  official checking link, or leave ""
   date:    YYYY-MM-DD, used only for sorting (newest first)
   shown:   the date as it appears on the site
   group:   climate, water, lead or skills  */
const CERTIFICATES = [
  { title: "Six Sigma White Belt", issuer: "Council for Six Sigma Certification (CSSC)", partners: "", type: "Certification", date: "2026-12-13", shown: "13 Dec 2026", group: "skills", about: "Passed the White Belt exam on the basics of Six Sigma: DMAIC, Lean wastes, belt roles and how improvement projects are run. Certification No. GIeFwaTsiD.", tags: ["Six Sigma", "Quality management", "Process improvement"], image: "img/certs/cssc-six-sigma-white-belt.jpg", pdf: "certs/cssc-six-sigma-white-belt.pdf", verify: "" },
  { title: "Generative AI Overview for Project Managers", issuer: "Project Management Institute (PMI)", partners: "", type: "Certificate of course completion", date: "2026-12-13", shown: "13 Dec 2026", group: "skills", about: "Using generative AI across project work: tools, prompting and real PM use cases. Earned 5 PDUs; final assessment passed.", tags: ["Project management", "Generative AI", "PDUs"], image: "img/certs/pmi-genai-overview.jpg", pdf: "certs/pmi-genai-overview.pdf", verify: "" },
  { title: "Flood Hazard and Exposure Mapping", issuer: "UNESCO", partners: "Flanders, Antea Group", type: "Course certificate", date: "2025-11-28", shown: "28 Nov 2025", group: "climate", about: "Mapping flood hazard and the people and assets exposed to it.", tags: ["Flood risk", "Hydrology", "Mapping"], image: "img/certs/unesco-flood-hazard-mapping.jpg", pdf: "certs/unesco-flood-hazard-mapping.pdf", verify: "https://openlearning.unesco.org/certificates/d92d49f711b24f5bbc3c8ba91b66f1a8" },
  { title: "Leadership and Followership", issuer: "The Open University (OpenLearn)", partners: "", type: "Statement of participation", date: "2025-11-24", shown: "24 Nov 2025", group: "lead", about: "24-hour course on leadership and followership in the workplace, all tests passed. Course code LF_2.", tags: ["Leadership", "Teamwork"], image: "img/certs/openlearn-leadership-followership.jpg", pdf: "certs/openlearn-leadership-followership.pdf", verify: "" },
  { title: "Landslide Risk Assessment, Monitoring, and Forecasting", issuer: "UNESCO", partners: "UNESCO Chair, University of Florence", type: "Course certificate", date: "2025-11-13", shown: "13 Nov 2025", group: "climate", about: "Assessing, monitoring and forecasting landslide risk.", tags: ["Landslides", "Geohazards", "DRR"], image: "img/certs/unesco-landslide-risk.jpg", pdf: "certs/unesco-landslide-risk.pdf", verify: "https://openlearning.unesco.org/certificates/9ecaf748a8ed413d86c02a1874f47a59" },
  { title: "Introduction to Climate Risk Informed Decision Analysis (CRIDA)", issuer: "UNESCO", partners: "Flanders, ICIWaRM, AGWA, Deltares", type: "Course certificate", date: "2025-11-13", shown: "13 Nov 2025", group: "climate", about: "Making water-resources decisions that hold up under an uncertain climate.", tags: ["Climate adaptation", "Water resources"], image: "img/certs/unesco-crida.jpg", pdf: "certs/unesco-crida.pdf", verify: "https://openlearning.unesco.org/certificates/d3e2001ff3c64aaa90a83b64f66c9972" },
  { title: "Forest and Water Nexus: Introduction", issuer: "FAO elearning Academy", partners: "", type: "Course certificate", date: "2025-11-05", shown: "5 Nov 2025", group: "water", about: "Passed the final test on how forests shape water supply and quality.", tags: ["Watersheds", "Forests"], image: "img/certs/fao-forest-water-nexus.jpg", pdf: "certs/fao-forest-water-nexus.pdf", verify: "https://elearning.fao.org/admin/tool/certificate/index.php?code=2102542742IS" },
  { title: "Wetlands and Agriculture: Pathways to Sustainability", issuer: "FAO elearning Academy", partners: "", type: "Course certificate", date: "2025-11-05", shown: "5 Nov 2025", group: "water", about: "Passed the final test on managing wetlands alongside farming.", tags: ["Wetlands", "Sustainability"], image: "img/certs/fao-wetlands-agriculture.jpg", pdf: "certs/fao-wetlands-agriculture.pdf", verify: "https://elearning.fao.org/admin/tool/certificate/index.php?code=2341454466IS" },
  { title: "Selection, Assessment and Purchase of Power Sources and Implements", issuer: "FAO elearning Academy", partners: "", type: "Course certificate", date: "2025-11-05", shown: "5 Nov 2025", group: "water", about: "Passed the final test on choosing and procuring farm power and machinery.", tags: ["Mechanisation", "Procurement"], image: "img/certs/fao-power-sources-implements.jpg", pdf: "certs/fao-power-sources-implements.pdf", verify: "https://elearning.fao.org/admin/tool/certificate/index.php?code=7811968444IS" },
  { title: "Resilient Rivers: Watershed-based Management of Forests, Freshwater, and Inland Fisheries", issuer: "FAO elearning Academy", partners: "", type: "Course certificate", date: "2025-11-04", shown: "4 Nov 2025", group: "water", about: "Passed the final test on managing rivers at the scale of the whole watershed.", tags: ["Rivers", "Watershed management"], image: "img/certs/fao-resilient-rivers.jpg", pdf: "certs/fao-resilient-rivers.pdf", verify: "https://elearning.fao.org/admin/tool/certificate/index.php?code=5306141149IS" },
  { title: "Aspire Leaders Program 2025, Module 1", issuer: "Aspire Institute", partners: "", type: "Module badge", date: "2025-11-01", shown: "2025", group: "lead", about: "Completed Module 1, Personal and Professional Development: 15 hours of active participation, the first of two core modules.", tags: ["Leadership", "Personal development"], image: "img/certs/aspire-leaders-module1.jpg", pdf: "certs/aspire-leaders-module1.pdf", verify: "" },
  { title: "One Million Leaders Asia Fellowship 2025", issuer: "OML Global", partners: "NELIS Global", type: "Certificate of completion", date: "2025-10-26", shown: "26 Oct 2025", group: "lead", about: "Completed every requirement of the fellowship, March to October 2025.", tags: ["Fellowship", "Leadership"], image: "img/certs/omlas-fellowship-2025.jpg", pdf: "certs/omlas-fellowship-2025.pdf", verify: "" },
  { title: "7-Day Online ArcGIS Training", issuer: "CESS-Nepal", partners: "", type: "Certificate of completion", date: "2025-08-04", shown: "12–19 Shrawan 2082", group: "skills", about: "Geospatial technologies, mapping and spatial analysis in ArcGIS.", tags: ["ArcGIS", "GIS", "Spatial analysis"], image: "img/certs/cess-arcgis-training.jpg", pdf: "certs/cess-arcgis-training.pdf", verify: "" },
  { title: "Technical Lead, Maths and Physics Society", issuer: "MAPS, Pulchowk Campus", partners: "", type: "Certificate of appreciation", date: "2025-06-01", shown: "2025", group: "skills", about: "Recognised for outstanding contribution as Technical Lead.", tags: ["Leadership role", "Student society"], image: "img/certs/maps-technical-lead.jpg", pdf: "certs/maps-technical-lead.pdf", verify: "" },
  { title: "Graphics Designer, SEDS Pulchowk", issuer: "SEDS Pulchowk", partners: "", type: "Certificate of appreciation", date: "2023-06-01", shown: "Tenure 2022–2023", group: "skills", about: "Recognised for serving as Graphics Designer; countersigned by the Campus Chief, IOE Pulchowk.", tags: ["Design", "Student society"], image: "", pdf: "https://drive.google.com/file/d/12UGfKV_tyYjA-ypKC9juv2ogQB0M-Yrw/view?usp=drivesdk", verify: "" }
];

const CERT_GROUPS = { climate: "Climate and hazards", water: "Water and environment", lead: "Leadership", skills: "Skills and roles" };

/* SWIMMING: each clip has a video file, a still image shown before it plays, a title and a line of text. */
const SWIMMING = {
  intro: "The pool is where I reset. Here are a few clips from my Instagram stories: different strokes, a little technique, and some quiet time underwater.",
  url: "https://www.instagram.com/ishaanchamp101/", handle: "@ishaanchamp101",
  clips: [
    { title: "Breaststroke, backstroke & freestyle", text: "Me and my obsession with swimming, all three strokes in one session.", src: "media/swim-montage.mp4", poster: "media/swim-montage.jpg" },
    { title: "Freestyle laps", text: "Steady freestyle, length after length.", src: "media/swim-freestyle.mp4", poster: "media/swim-freestyle.jpg" },
    { title: "Butterfly practice", text: "Practising butterfly, with a few tips I picked up.", src: "media/swim-butterfly.mp4", poster: "media/swim-butterfly.jpg" },
    { title: "Meditating underwater", text: "Sitting still at the bottom of the pool. My favourite kind of quiet.", src: "media/swim-meditate.mp4", poster: "media/swim-meditate.jpg" },
    { title: "Gliding", text: "Love gliding in water.", src: "media/swim-glide.mp4", poster: "media/swim-glide.jpg" },
    { title: "Jumping in", text: "Fun times at the pool.", src: "media/swim-dive.mp4", poster: "media/swim-dive.jpg" }
  ]
};
QUOTES.swimming = "Out on the water, every stroke is a little bit of freedom.";
QUOTES.extras = "Even the longest voyage needs a little time ashore.";
QUOTES.music = "Every ship needs a song to sail by.";
QUOTES.blogs = "A good captain writes down the voyage, storms included.";

/* EXTRAS: the pages behind the "Extras" button on the home page */
/* Engineering Shorts page (home button). To add a short: put the video and cover in media/, then copy a block. */
const SHORTS = {
  intro: "Engineering Shorts is my Instagram page about the reasons behind civil engineering designs. I take one question at a time, like why a road breaks up or how a bridge stands with no pillar in the river, and answer it in under a minute.",
  about: [
    { title: "One question per short", text: "Earthquakes, bridges, hydropower, roads, railways and natural hazards." },
    { title: "3D animated", text: "You see the forces, water and soil at work instead of reading about them." },
    { title: "In Nepali, with English subtitles", text: "Many examples come from Nepal: its trail bridges, hydropower, highways and Kathmandu’s buildings." }
  ],
  url: "https://www.instagram.com/engineering_shorts_101/", handle: "@engineering_shorts_101",
  clips: [
    { title: "How Nepal’s trail bridges work", text: "Cables, towers and anchors carry a whole village across the gorge.", src: "media/short-trail-bridge.mp4", poster: "media/short-trail-bridge.jpg", url: "https://www.instagram.com/reel/DhamO8mI5XT/" },
    { title: "What is a surge tank?", text: "Where the water goes when a hydropower valve shuts in a hurry.", src: "media/short-surge-tank.mp4", poster: "media/short-surge-tank.jpg", url: "https://www.instagram.com/reel/DhZsBUjoN46/" },
    { title: "Base isolation", text: "Rubber and steel pads let the ground move while the building sways gently.", src: "media/short-base-isolation.mp4", poster: "media/short-base-isolation.jpg", url: "https://www.instagram.com/reel/DhN1BRioWM2/" },
    { title: "Why roads get potholes so fast", text: "A small crack, some rain and a lot of wheels.", src: "media/short-potholes.mp4", poster: "media/short-potholes.jpg", url: "https://www.instagram.com/reel/DhZdwd-InJx/" },
    { title: "The steel ball inside a skyscraper", text: "How a tuned mass damper calms Taipei 101 in a typhoon.", src: "media/short-mass-damper.mp4", poster: "media/short-mass-damper.jpg", url: "https://www.instagram.com/reel/DhPNaKlIKe6/" },
    { title: "The soft storey problem", text: "Why a building with open shops on the ground floor can fail first in an earthquake.", src: "media/short-soft-storey.mp4", poster: "media/short-soft-storey.jpg", url: "https://www.instagram.com/reel/DhMQNo3I5GI/" }
  ]
};

/* Shake Test page (home button). play = the web game, apk = the Android download. */
const SHAKETEST = {
  intro: "Shake Test is an earthquake building game I’m developing. Pick the parts, stay inside the budget, then shake your building and see if it stands. There are 100 levels, each built on a real earthquake.",
  play: "shake-test/play.html", apk: "shake-test/shake-test.apk", apkNote: "Android 7 or newer · 0.2 MB · no ads · works offline",
  install: ["Tap Download for Android and open the file when it finishes.", "If Android asks, allow your browser to install apps. It asks because the game isn’t on Google Play yet.", "Tap Install, then open Shake Test."]
};

const EXTRAS = [
  { id: "swimming", title: "Swimming", text: "Strokes, drills and quiet time underwater.", poster: "media/swim-montage.jpg" },
  { id: "music", title: "Music", text: "Keyboard and guitar covers, from sea shanties to rock solos.", poster: "img/music-cover.jpg" },
  { id: "blogs", title: "Blogs", text: "Thoughts on engineering student life, Nepal and growing up.", poster: "img/blogs-cover.svg" }
];

/* BLOGS: my posts on Medium. Newest first. To add one: copy a line and change the title, date, text and link. */
const BLOGS = {
  intro: "I write on Medium about life as an engineering student in Nepal, the country around me, and whatever I can't stop thinking about.",
  url: "https://medium.com/@ishaanchamp101", handle: "@ishaanchamp101",
  posts: [
    { title: "What If Every Day Was Our Birthday?", date: "14 Aug 2026", text: "Turning 20, and wishing we treated ordinary days with the patience and gratitude we save for birthdays.", url: "https://ishaanchamp101.medium.com/what-if-every-day-was-our-birthday-a1ab878198bf" },
    { title: "The Effect of Personal Life on Academic Life", date: "14 Aug 2026", text: "How what happens at home, good or bad, shows up in a student's grades.", url: "https://ishaanchamp101.medium.com/the-effect-of-personal-life-on-academic-life-e46b7658d4b2" },
    { title: "Nepali Civil Servants Suck", date: "9 Aug 2026", text: "Frustrations from government offices, and a call for public service that respects the public.", url: "https://ishaanchamp101.medium.com/nepali-civil-servants-suck-c3ad76742ee9" },
    { title: "Do Nepali People Really Understand Traffic Signs?", date: "28 Jul 2026", text: "What our survey found: people recognise road signs but often read them wrong.", url: "https://ishaanchamp101.medium.com/do-nepali-people-really-understand-traffic-signs-ae1372fec16d" },
    { title: "We Need Some Serious Changes", date: "8 Jun 2026", text: "Nepal's problems start with everyday shortcuts, from punctuality to public toilets.", url: "https://ishaanchamp101.medium.com/we-need-some-serious-changes-7f50d02c4139" },
    { title: "Is It Okay to Not Have a Plan in Life?", date: "22 May 2026", text: "On not having one fixed passion, and the freedom of exploring many.", url: "https://ishaanchamp101.medium.com/is-it-okay-to-not-have-a-plan-in-life-eeef05c55d56" },
    { title: "Hacking Through a Civil Engineering Degree", date: "19 May 2026", text: "Practical tips for BE students in Nepal: grades, CVs, mentors, internships, clubs, software and portfolios.", url: "https://ishaanchamp101.medium.com/hacking-through-a-civil-engineering-degree-perfect-ways-to-become-cool-during-be-studies-in-nepal-076ba32ac7a1" },
    { title: "Time Management in an Engineering Student's Life", date: "18 May 2026", text: "Juggling classes, backlogs and extracurriculars, and why there is no single formula.", url: "https://ishaanchamp101.medium.com/time-management-in-an-engineering-students-life-860602b7328d" },
    { title: "Stages of a Nepali Civil Engineering Student During Bachelors", date: "17 May 2026", text: "Year one excitement, year two reality, year three doubts. Year four: to be continued.", url: "https://ishaanchamp101.medium.com/stages-of-a-nepali-civil-engineering-student-during-bachelors-080eea15ea88" },
    { title: "A Visit to an Enjoyable yet Inspiring Farm", date: "13 Mar 2025", text: "Permaculture, the APPA approach and farm-to-table food at Okharbot Organic Farm, Dhulikhel.", url: "https://ishaanchamp101.medium.com/a-visit-to-an-enjoyable-yet-inspiring-farm-ff18fae39412" }
  ]
};

/* MUSIC: clips from my Instagram. Each has a video, a still image, a title, the instrument and a line of text. */
const MUSIC = {
  intro: "I love music, all kinds of it: classical, film scores, rock, anime soundtracks and whatever is playing at the time. When I need a break from engineering, I sit down at the keyboard or pick up the guitar.",
  instruments: ["Keyboard", "Guitar"],
  url: "https://www.instagram.com/ishaanchamp101/", handle: "@ishaanchamp101",
  clips: [
    { title: "Binks' Sake", inst: "Keyboard", text: "The One Piece sea shanty, of course.", src: "media/music-binks-sake.mp4", poster: "media/music-binks-sake.jpg" },
    { title: "River Flows in You", inst: "Keyboard", text: "Yiruma's piece, one of my favourites to play.", src: "media/music-river-flows.mp4", poster: "media/music-river-flows.jpg" },
    { title: "Canon in D", inst: "Keyboard", text: "Pachelbel's Canon, the classic.", src: "media/music-canon-in-d.mp4", poster: "media/music-canon-in-d.jpg" },
    { title: "My Heart Will Go On", inst: "Keyboard", text: "Played by me.", src: "media/music-my-heart.mp4", poster: "media/music-my-heart.jpg" },
    { title: "Hotel California", inst: "Guitar", text: "My cover on acoustic guitar.", src: "media/music-hotel-california.mp4", poster: "media/music-hotel-california.jpg" },
    { title: "November Rain (solo)", inst: "Guitar", text: "Having a go at the guitar solo.", src: "media/music-november-rain.mp4", poster: "media/music-november-rain.jpg" }
  ]
};

const MEDIA = {
  recipes: { intro: "Cooking and baking are how I unwind. Here are a few glimpses of what I have been making, straight from my TikTok.", url: "https://www.tiktok.com/@ishaanchamp101", where: "TikTok", handle: "@ishaanchamp101", items: ["Glimpse 01", "Glimpse 02", "Glimpse 03"] },
  gadgets: { intro: "Short, honest takes on the gadgets I use and try out, straight from my Instagram.", url: "https://www.instagram.com/ishaanchamp102/", where: "Instagram", handle: "@ishaanchamp102", items: ["Review 01", "Review 02", "Review 03"] }
};


/* HOME PAGE LAYOUT
   "harbour" is the current design. "deck" is the earlier card layout.
   Add ?home=deck to the address to look at the other one without changing this file. */
const HOME_LAYOUT = "harbour";
/* The three pictures on the Projects glimpse in the "deck" layout. */
const HOME_PROJECT_PHOTOS = ["img/projects/house-top-living.jpg", "img/projects/ftw-on-lake.jpg", "img/projects/glof-thulagi-flood-maps.jpg"];
/* Bigger home sections for Projects, Work Experience and Extras: "bands", "board" or "split".
   Leave it "" to keep them as small rows. Add ?show=bands (or board, split) to the address to try one. */
const HOME_SHOWCASE = "board";
/* Projects are split into two groups: kind: "design" (made in software) and everything else (built on site). */
const PROJECT_KINDS = { design: { title: "Designed in software", note: "Models and designs I made on the computer." }, built: { title: "Built on site", note: "Things we built with communities and schools." } };
/* Home page text. "groups" lists which pages appear in each box of "Everything on this site". */
const HOME = {
  intro: "Final-year civil engineering student at Pulchowk Campus, IOE. I model floods, design buildings and study traffic, and I have a site engineer placement with Fujita Corporation from 2028.",
  featuredTitle: "What I’ve built",
  featuredNote: "Four recent projects, each with its own page that explains the problem, what I did and what came out of it, in plain words.",
  groups: [
    { title: "My engineering", note: "Projects, studies, jobs and training.", items: ["projects", "research", "work", "certifications"] },
    { title: "Things I make", note: "Videos, a game and writing, for engineers and everyone else.", items: ["engineering-shorts", "shake-test", "blogs"] },
    { title: "Off duty", note: "The rest of me.", items: ["about", "involvements", "extras", "recipes", "gadgets"] }
  ]
};
/* One line under each page's name on the home page. */
const GLIMPSE = {
  about: "Who I am, the languages I speak, and how I spend my time off.",
  projects: "Hands-on work, from flood models to floating wetlands.",
  research: "Papers and studies I’m writing or have written.",
  work: "Where I’ve taught, and where I’m headed.",
  involvements: "The clubs, fellowships and teams I’ve been part of.",
  certifications: "Courses and trainings, with the certificates to show for them.",
  "engineering-shorts": "One-minute 3D explainers on why things are built the way they are.",
  "shake-test": "My earthquake building game: build, shake, see if it stands.",
  extras: "Swimming, music and my blogs.",
  blogs: "What I write on Medium about student life and Nepal.",
  recipes: "What I’ve been cooking and baking lately.",
  gadgets: "Honest takes on the tech I use.",
  contact: "Get in touch for work, research or a chat."
};
QUOTES.explore = "Every port on this chart has a story. Pick one and set sail.";

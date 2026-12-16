/* =====================================================================
   Sources each module was checked against (shown at the end of each module),
   and the help contacts used in Module 2 and on the course home.
   ===================================================================== */
H.REVIEWED = 'December 2026';
H.HELPLINES = [ // checked December 2026
  { n: '100', t: 'Nepal Police emergency' },
  { n: 'cyberbureau.nepalpolice.gov.np', href: 'https://cyberbureau.nepalpolice.gov.np', t: 'Report online fraud, hacking or harassment to the Nepal Police Cyber Bureau' },
  { n: '1098', t: 'Child Helpline (CWIN): free help for children, including online abuse' }
];
H.helpCard = () => `<div class="help" role="group" aria-label="Who can help"><h3>Who can help</h3><p>If something online worries you, stop, keep the evidence (screenshots, links) and tell a parent or teacher. You can also report it:</p><ul>${H.HELPLINES.map(h => `<li><a href="${h.href || 'tel:' + h.n}"${h.href ? ' target="_blank" rel="noopener"' : ''}>${h.n}</a> – ${H.esc(h.t)}</li>`).join('')}</ul></div>`;
H.SOURCES = {
  all: [
    ['Basic Education Curriculum 2077, Grades 6–8: Science and Technology, Grade 8', 'Curriculum Development Centre, Nepal', 'https://moecdc.gov.np']
  ],
  1: [
    ['ISO 7010 safety signs (graphical symbols)', 'International Organization for Standardization, drawings via the isosigns package', 'https://github.com/BenSt099/isosigns'],
    ['Biology 2e, section 1.1: The science of biology (the scientific method)', 'OpenStax, Rice University', 'https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology']
  ],
  2: [
    ['Electronic Transactions Act, 2063 (2008)', 'Nepal Law Commission', 'https://lawcommission.gov.np'],
    ['Cyber Bureau: reporting cybercrime', 'Nepal Police', 'https://cyberbureau.nepalpolice.gov.np'],
    ['Cybercrime complaints in fiscal year 2082/83 (20,526 complaints)', 'Central Police Newsroom, reported by The Himalayan Times, August 2026', 'https://thehimalayantimes.com'],
    ['Recommendation on the Ethics of Artificial Intelligence', 'UNESCO', 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics'],
    ['The NIST Definition of Cloud Computing (SP 800-145)', 'US National Institute of Standards and Technology', 'https://csrc.nist.gov/pubs/sp/800/145/final']
  ],
  3: [
    ['Biology 2e: chapters 4 (cell structure), 13 and 22 (microorganisms), 21 (viruses)', 'OpenStax, Rice University', 'https://openstax.org/details/books/biology-2e'],
    ['Anatomy and Physiology 2e, section 1.2: Structural organization of the human body', 'OpenStax, Rice University', 'https://openstax.org/details/books/anatomy-and-physiology-2e'],
    ['Five keys to safer food', 'World Health Organization', 'https://www.who.int/publications/i/item/9789241594639']
  ],
  4: [
    ['Protected areas of Nepal (23.39% of land)', 'Department of National Parks and Wildlife Conservation', 'https://dnpwc.gov.np'],
    ['Chhayanath National Park declared, 13th national park (2025)', 'Ratopati and Ekantipur news reports', 'https://english.ratopati.com/story/40665'],
    ['Tiger census 2026: Nepal’s tiger number increases to 429', 'IUCN and Government of Nepal, July 2026', 'https://iucn.org/story/202607/tiger-census-nepals-tiger-number-increases-429'],
    ['National Rhino Count 2021: 752 one-horned rhinos', 'Department of National Parks and Wildlife Conservation; WWF', 'https://www.worldwildlife.org/news/stories/nepals-rhino-population-rises-16/'],
    ['Transforming our world: the 2030 Agenda for Sustainable Development', 'United Nations', 'https://sdgs.un.org/goals'],
    ['Country profile: Nepal (biodiversity facts)', 'Convention on Biological Diversity', 'https://www.cbd.int/countries/profile?country=np']
  ],
  5: [
    ['Biology 2e: chapter 32 (plant reproduction) and 43 (animal reproduction)', 'OpenStax, Rice University', 'https://openstax.org/details/books/biology-2e']
  ],
  6: [
    ['College Physics 2e: chapters 2 (kinematics), 9 (statics and levers) and 11 (fluid pressure)', 'OpenStax, Rice University', 'https://openstax.org/details/books/college-physics-2e']
  ],
  7: [
    ['College Physics 2e: chapters 14 (heat transfer), 16–17 (waves and sound), 25 (mirrors)', 'OpenStax, Rice University', 'https://openstax.org/details/books/college-physics-2e'],
    ['Trends in atmospheric carbon dioxide, Mauna Loa annual means', 'NOAA Global Monitoring Laboratory', 'https://gml.noaa.gov/ccgg/trends/'],
    ['Greenhouse Gas Bulletin No. 22 (CO₂ 426.8 ppm in 2025)', 'World Meteorological Organization, October 2026', 'https://wmo.int/resources/publication-series/greenhouse-gas-bulletin/no-22'],
    ['National Sound Quality Standard, 2069 (2012)', 'Government of Nepal, Nepal Gazette', 'https://mofe.gov.np']
  ],
  8: [
    ['College Physics 2e: chapters 22–23 (magnetism) and 20 (electrical safety)', 'OpenStax, Rice University', 'https://openstax.org/details/books/college-physics-2e'],
    ['World Magnetic Model (magnetic poles and declination)', 'NOAA National Centers for Environmental Information', 'https://www.ncei.noaa.gov/products/world-magnetic-model']
  ],
  9: [
    ['Chemistry 2e: chapters 2 (atoms, molecules and formulas), 4 (equations) and 6 (periodic trends)', 'OpenStax, Rice University', 'https://openstax.org/details/books/chemistry-2e'],
    ['Periodic Table of Elements', 'International Union of Pure and Applied Chemistry', 'https://iupac.org/what-we-do/periodic-table-of-elements/']
  ],
  10: [
    ['Chemistry 2e: chapter 14 (acids and bases) and 18 (representative metals)', 'OpenStax, Rice University', 'https://openstax.org/details/books/chemistry-2e'],
    ['What is acid rain?', 'US Environmental Protection Agency', 'https://www.epa.gov/acidrain/what-acid-rain'],
    ['Hardness in drinking-water: background document', 'World Health Organization', 'https://www.who.int/publications/m/item/hardness-in-drinking-water---background-document']
  ],
  11: [
    ['Mineral resources of Nepal', 'Department of Mines and Geology, Government of Nepal', 'https://dmgnepal.gov.np'],
    ['Astronomy 2e: chapters 7 (solar system), 14 (comets and meteors), 26–29 (galaxies and the Big Bang)', 'OpenStax, Rice University', 'https://openstax.org/details/books/astronomy-2e'],
    ['IAU Resolution B5: definition of a planet and a dwarf planet (2006)', 'International Astronomical Union', 'https://www.iau.org/static/resolutions/Resolution_GA26-5-6.pdf'],
    ['International Chronostratigraphic Chart', 'International Commission on Stratigraphy', 'https://stratigraphy.org/chart'],
    ['Discovering the universe through the constellation Orion (star distances)', 'NASA Science', 'https://science.nasa.gov/universe/discovering-the-universe-through-the-constellation-orion'],
    ['Orion (constellation): table of main stars and distances', 'Wikipedia', 'https://en.wikipedia.org/wiki/Orion_(constellation)']
  ]
};
H.sourcesHTML = n => {
  const list = (H.SOURCES[n] || []).concat(H.SOURCES.all);
  return `<p class="mut">Science4U follows the CDC Nepal Grade 8 curriculum. Facts and figures in this unit were checked against these sources in ${H.REVIEWED}.</p><ul class="l src">${list.map(s => `<li><a href="${s[2]}" target="_blank" rel="noopener">${H.esc(s[0])}</a><br><span class="mut">${H.esc(s[1])}</span></li>`).join('')}</ul><p class="mut">Pictures and their licences are listed on the <a href="#credits">image credits</a> page.</p>`;
};

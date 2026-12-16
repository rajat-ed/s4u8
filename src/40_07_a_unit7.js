/* =====================================================================
   MODULE 7 Energy in Daily Life (C7.1.1–C7.3, 20 hours)
   ===================================================================== */
UNITS[6] = {
  n: 7, title: 'Energy in Daily Life',
  lessons: [
    { id: 'u7-l1', num: '7.1', title: 'Conduction of heat', ne: 'सञ्चालन', curriculum: ['C7.1.1'], blocks: [
      { think: 'A steel spoon in hot tea soon feels hot at the handle; a wooden spoon does not. Why?' },
      { p: '**Heat** is energy that flows from a hotter object to a colder one. It travels in three ways: **conduction**, **convection** and **radiation**.' },
      { fig: 'os-heat-room', h: 280, cap: 'A fireplace heats a room in all three ways: radiation from the flames, convection currents of warm air, and conduction through the floor and walls.' },
      { p: '**Conduction** is the transfer of heat through a substance from particle to particle, without the particles themselves moving from place to place. Heated particles vibrate faster and bump into their neighbours, passing energy along. In metals, free electrons carry energy very quickly, so metals conduct heat well.' },
      { fig: 'os-conduction', h: 230, cap: 'Fast particles on the hot side collide with slower ones and pass energy towards the cold side.' },
      { ix: 'conductRace' },
      { table: { caption: 'Good and poor conductors', head: ['Good conductors', 'Poor conductors (insulators)'], rows: [['Silver, copper, aluminium, iron, steel', 'Wood, plastic, rubber, cloth, wool, paper'], ['Heat passes quickly', 'Heat passes slowly'], ['Used where heat must pass: cooking pots, irons, radiators', 'Used to keep heat in or out: handles, quilts, sweaters, thermocol boxes']] } },
      { p: 'Liquids and gases are poor conductors because their particles are far apart. Trapped air is an excellent insulator: that is why woollen sweaters, feathers, double windows and the hollow walls of a mud house keep warmth in. Birds fluff up their feathers on cold days to trap more air.' }
    ] },
    { id: 'u7-l2', num: '7.2', title: 'Convection and the weather', ne: 'संवहन', curriculum: ['C7.1.2'], blocks: [
      { think: 'In a pot of water on a stove, which water gets hot first, and how does the rest get hot?' },
      { p: '**Convection** is the transfer of heat in liquids and gases by the actual movement of the heated particles. When part of a fluid is heated it expands, becomes less dense and rises; cooler, denser fluid sinks to take its place. This circular flow is a **convection current**.' },
      { fig: 'os-convection-pot', h: 260, cap: 'Water heated at the bottom rises; cooler water sinks, forming convection currents.' },
      { ix: 'seaBreeze' },
      { h3: 'Convection and the weather' },
      { list: ['**Sea and land breezes:** by day land heats faster than water, warm air rises over land and cool air flows in from the sea. At night the flow reverses.', '**Valley and mountain winds:** in Nepal, warm afternoon air flows up valleys; cold air drains down the slopes at night, which is why valley floors get foggy in winter mornings.', '**Clouds and rain:** warm, moist air rises, cools and its water vapour condenses into clouds. Monsoon thunderstorms grow from strong convection.', '**Monsoon:** in summer the land of South Asia heats more than the Indian Ocean, so moist ocean air is drawn in, bringing rain to Nepal from June to September.'] },
      { fig: 'os-cumulus', h: 260, cap: 'Tall cumulus clouds grow when warm, moist air rises by convection.' },
      { h3: 'Uses of convection' },
      { list: ['Ventilators are placed high on walls so warm, used air can escape, while fresh air enters through lower windows.', 'Heaters are placed low and air conditioners high in a room.', 'Chimneys carry hot smoke upward.', 'Water in a geyser or tank is heated from below.'] }
    ] },
    { id: 'u7-l3', num: '7.3', title: 'Radiation and the effect of colour', ne: 'विकिरण', curriculum: ['C7.1.3', 'C7.1.4'], blocks: [
      { think: 'Heat from the Sun crosses 150 million km of empty space. It cannot travel by conduction or convection. How does it reach us?' },
      { p: '**Radiation** is the transfer of heat by electromagnetic waves (mainly **infrared**), without any medium. It can pass through empty space (a vacuum), which is how the Sun warms the earth. Every warm object radiates: a fire, a heater, your body.' },
      { list: ['Radiation travels in straight lines at the speed of light (3 × 10⁸ m/s).', 'It warms the object that absorbs it, not the air it passes through.', 'Hotter objects radiate more strongly.'] },
      { h3: 'The effect of colour' },
      { p: '**Dark, dull (matt) surfaces** absorb radiation well and also give it out well. **Light, shiny surfaces** reflect most radiation, so they absorb and emit little.' },
      { ix: 'colourCans' },
      { list: ['Houses in hot places are painted white; solar water heaters have black pipes and panels.', 'Light-coloured cotton clothes keep us cool in summer; dark clothes feel warmer in winter sunshine.', 'Petrol and milk tankers are painted silver to reflect sunlight.', 'Cooking pots are often blackened at the bottom to absorb heat; the shiny lining of a thermos and of emergency blankets reflects radiation.'] }
    ] },
    { id: 'u7-l4', num: '7.4', title: 'Waves: mechanical and electromagnetic', ne: 'तरङ्ग', curriculum: ['C7.1.4'], blocks: [
      { think: 'Drop a stone into a pond. A leaf floating nearby bobs up and down, but does it travel to the shore with the waves?' },
      { p: 'A **wave** is a disturbance that carries energy from one place to another without carrying matter. The particles of the medium only vibrate about their positions.' },
      { table: { caption: 'Terms used with waves', head: ['Term', 'Meaning', 'Unit'], rows: [['Wavelength (λ)', 'Distance between two crests (or two troughs)', 'metre (m)'], ['Frequency (f)', 'Number of waves passing a point in one second', 'hertz (Hz)'], ['Amplitude', 'Largest displacement from the rest position', 'metre (m)'], ['Wave speed (v)', 'Distance a wave travels in one second', 'm/s'], ['Time period (T)', 'Time for one complete wave; T = 1 ÷ f', 'second (s)']] } },
      { box: { type: 'updated', title: 'Wave equation', text: 'v = f × λ. Wave speed = frequency × wavelength.' } },
      { ix: 'waveSim' },
      { h3: 'Mechanical and electromagnetic waves' },
      { table: { caption: 'Two kinds of waves', head: ['Mechanical waves', 'Electromagnetic waves'], rows: [['Need a medium (solid, liquid or gas)', 'Need no medium; travel through a vacuum'], ['Cannot travel through empty space', 'Travel at 3 × 10⁸ m/s in a vacuum'], ['Examples: sound, water waves, waves on a rope, earthquake waves', 'Examples: radio waves, microwaves, infrared, light, ultraviolet, X-rays, gamma rays'], ['Can be transverse (rope) or longitudinal (sound)', 'Always transverse']] } },
      { figs: ['os-transverse', 'os-longitudinal'], cols: 2, h: 140, cap: 'Left: a transverse wave; the rope moves up and down across the direction of travel. Right: a longitudinal wave; the spring moves back and forth along the direction of travel.' },
      { fig: 'os-em-spectrum', h: 220, cap: 'The electromagnetic spectrum. Heat radiation is infrared, just beyond red light.' },
      { p: 'The Sun, fires and heaters give out electromagnetic waves. When these waves are absorbed, their energy turns into heat. Because they need no medium, sunlight reaches us across space: this is radiation.' }
    ] },
    { id: 'u7-l5', num: '7.5', title: 'The thermos flask', curriculum: ['C7.1.5'], blocks: [
      { think: 'The same flask keeps tea hot in winter and cold juice cold in summer. How can one design do both jobs?' },
      { p: 'A **thermos flask** (vacuum flask) was invented by James Dewar in 1892. It keeps hot liquids hot and cold liquids cold for many hours by reducing all three methods of heat transfer.' },
      { fig: 'os-thermos', h: 340, cap: 'Inside a thermos flask: a double-walled glass bottle with silvered surfaces and a vacuum between the walls, held by a spring and rubber supports in an outer case.' },
      { table: { caption: 'Parts of a thermos flask', head: ['Part', 'Stops', 'How'], rows: [['Vacuum between the double walls', 'Conduction and convection', 'There are no particles to pass heat on or to move'], ['Silvered (shiny) inner surfaces', 'Radiation', 'They reflect heat back: inwards for hot drinks, outwards for cold'], ['Stopper of cork or plastic', 'Conduction and convection through the top', 'Poor conductor; stops warm air escaping'], ['Cork or rubber supports and spring', 'Conduction to the case; also protects the glass', 'Poor conductors, small contact area'], ['Outer case', 'Protects the fragile glass bottle', '']] } },
      { ix: 'thermos3D' }, { ix: 'thermosSort' },
      { p: 'Some heat still escapes slowly through the stopper and the glass at the neck, so a hot drink cools over about a day.' }
    ] },
    { id: 'u7-l6', num: '7.6', title: 'Greenhouses and the greenhouse effect', ne: 'हरितगृह', curriculum: ['C7.1.6'], blocks: [
      { think: 'Farmers in Jumla and Mustang grow tomatoes in plastic tunnels even when it is cold outside. How does the tunnel keep the plants warm?' },
      { p: 'A **greenhouse** is a house made of glass or clear plastic in which plants are grown. Short-wave sunlight passes through the glass and warms the soil and plants. They give out heat as long-wave infrared radiation, which cannot easily pass back out through the glass. The closed house also stops warm air escaping by convection. So the inside stays warmer than outside.' },
      { list: ['Vegetables and flowers can be grown out of season and in cold places.', 'Seedlings are raised early and protected from frost, hail and pests.', 'Farmers in many districts of Nepal use plastic tunnels for tomatoes, cucumbers and capsicum.'] },
      { h3: 'The greenhouse effect' },
      { p: 'The earth’s atmosphere acts like a greenhouse. Gases such as **carbon dioxide (CO₂)**, **methane (CH₄)**, **nitrous oxide (N₂O)** and **water vapour** let sunlight in but absorb part of the infrared radiation the earth gives out, keeping the surface warm. This natural **greenhouse effect** keeps the earth’s average temperature at about 15 °C instead of about −18 °C, which makes life possible.' },
      { fig: 'os-greenhouse-effect', h: 280, cap: 'Greenhouse gases trap part of the heat given off by the earth.' },
      { ix: 'greenhouseSim' },
      { p: 'Burning coal, oil, gas and wood, cutting forests and some farming add extra greenhouse gases. The extra heat they trap is causing **global warming**: the average temperature of the earth has already risen by more than 1.2 °C since the late 1800s.' },
      { ix: 'co2Chart' },
      { list: ['Effects in Nepal: Himalayan glaciers are shrinking, glacial lakes such as Tsho Rolpa grow and may burst, rainfall becomes more erratic, and floods, landslides and droughts become more frequent.', 'Ways to reduce it: use hydropower, solar and electric vehicles; plant and protect forests; save energy; cut waste.'] }
    ] },
    { id: 'u7-l7', num: '7.7', title: 'Concave and convex mirrors', curriculum: ['C7.2.1', 'C7.2.2'], blocks: [
      { think: 'Look at your face in the inside and the back of a shiny steel spoon. Why do the images look different?' },
      { p: 'A **spherical mirror** is a mirror whose reflecting surface is part of a hollow sphere. If it reflects from the inside (caved in) surface, it is a **concave mirror**; if it reflects from the outside (bulging) surface, it is a **convex mirror**. The inside of a spoon acts like a concave mirror; the back acts like a convex mirror.' },
      { figs: ['os-concave-focus', 'os-convex-focus'], cols: 2, h: 220, cap: 'Left: a concave mirror converges parallel rays to a real focus F. Right: a convex mirror spreads them out, as if they came from a virtual focus behind it.' },
      { h3: 'Terms' },
      { table: { caption: 'Terms for spherical mirrors', head: ['Term', 'Meaning'], rows: [['Pole (P)', 'The centre of the mirror’s surface'], ['Centre of curvature (C)', 'The centre of the sphere of which the mirror is a part'], ['Radius of curvature (R)', 'Distance from the pole to the centre of curvature'], ['Principal axis', 'The straight line through the pole and the centre of curvature'], ['Principal focus (F)', 'The point where rays parallel to the principal axis meet (concave) or seem to come from (convex) after reflection'], ['Focal length (f)', 'Distance from the pole to the focus; f = R ÷ 2'], ['Aperture', 'The width of the mirror’s reflecting surface']] } },
      { ix: 'mirrorTerms' }, { ix: 'mirrorRays' },
      { p: 'A concave mirror is called a **converging mirror** and a convex mirror a **diverging mirror**. Both obey the law of reflection: the angle of incidence equals the angle of reflection, measured from the normal (the line from C to the point where the ray hits).' }
    ] },
    { id: 'u7-l8', num: '7.8', title: 'Images in spherical mirrors', curriculum: ['C7.2.2'], blocks: [
      { p: 'To find an image, draw two of these rays from the top of the object:' },
      { olist: ['A ray **parallel to the principal axis** reflects **through F** (concave) or as if from F (convex).', 'A ray **through F** (or heading towards F for convex) reflects **parallel to the axis**.', 'A ray **through C** (or heading towards C for convex) reflects **straight back** on itself.'] },
      { p: 'Where the reflected rays meet, a **real image** forms: it can be caught on a screen and is upside down (inverted). Where they only seem to meet when traced back behind the mirror, a **virtual image** forms: it cannot be caught on a screen and is upright (erect).' },
      { ix: 'raySim' },
      { table: { caption: 'Images formed by a concave mirror', head: ['Object position', 'Image position', 'Nature and size'], rows: [['At infinity', 'At F', 'Real, inverted, point-sized'], ['Beyond C', 'Between F and C', 'Real, inverted, smaller'], ['At C', 'At C', 'Real, inverted, same size'], ['Between C and F', 'Beyond C', 'Real, inverted, larger'], ['At F', 'At infinity', 'Real, inverted, very large'], ['Between F and P', 'Behind the mirror', 'Virtual, erect, larger']] } },
      { p: 'A **convex mirror** always forms a **virtual, erect and smaller** image behind the mirror, between P and F, wherever the object is.' },
      { figs: ['os-concave-real', 'os-concave-virtual'], cols: 2, h: 240, cap: 'Left: object beyond F, real inverted image. Right: object inside F, virtual enlarged upright image, as in a make-up mirror.' }
    ] },
    { id: 'u7-l9', num: '7.9', title: 'Uses of spherical mirrors', curriculum: ['C7.2.2'], blocks: [
      { table: { caption: 'Uses of spherical mirrors', head: ['Concave mirror', 'Convex mirror'], rows: [['Shaving and make-up mirrors: an enlarged, upright image when held close', 'Rear-view and side mirrors of vehicles: a wide view of traffic behind, always upright'], ['Dentists’ and ENT doctors’ mirrors: enlarged view and focus light', 'Mirrors at blind bends on hill roads in Nepal: show traffic coming round the corner'], ['Reflectors in torches, vehicle headlights and searchlights: a bulb at F gives a parallel beam', 'Security mirrors in shops, banks and ATMs: watch a large area'], ['Solar cookers and solar furnaces: focus sunlight to a hot spot', 'Street-light reflectors spread light over a wide area'], ['Large telescopes: collect light from distant stars', '']] } },
      { ix: 'mirrorUse' },
      { p: 'A convex mirror shows a wide field of view, but makes things look smaller and therefore farther away than they really are. That is why vehicle side mirrors carry the warning “objects in mirror are closer than they appear”.' }
    ] },
    { id: 'u7-l10', num: '7.10', title: 'Speed of sound', curriculum: ['C7.3'], blocks: [
      { think: 'During a storm you see lightning before you hear thunder. Why?' },
      { p: '**Sound** is a mechanical, longitudinal wave produced by vibrating objects. It needs a medium, so it cannot travel through a vacuum. It travels fastest in solids, slower in liquids and slowest in gases, because particles in solids are closest and most tightly linked.' },
      { table: { caption: 'Speed of sound in different media', head: ['Medium', 'Approximate speed'], rows: [['Air at 0 °C', '332 m/s'], ['Air at 20 °C', '343 m/s'], ['Water', '1,480 m/s'], ['Steel', 'about 5,000–6,000 m/s']] } },
      { p: 'Light travels at 3 × 10⁸ m/s, almost a million times faster than sound in air. So lightning is seen almost instantly, while thunder arrives about 3 seconds later for every kilometre of distance.' },
      { box: { type: 'updated', title: 'Speed of sound', text: 'v = f × λ. Also, v = distance ÷ time. For an echo, the sound travels to the wall and back: distance to wall = v × t ÷ 2.' } },
      { ix: 'soundCalc' }, { ix: 'echoSim' }
    ] },
    { id: 'u7-l11', num: '7.11', title: 'Audible sound, infrasound and ultrasound', curriculum: ['C7.3'], blocks: [
      { p: 'Healthy young people can hear sounds with frequencies from about **20 Hz to 20,000 Hz**. This range is **audible sound**. The upper limit falls with age.' },
      { list: ['**Infrasound:** below 20 Hz. Produced by earthquakes, volcanoes, thunder and large waves. Elephants and whales use it to communicate over long distances; some animals sense the infrasound of an earthquake before it strikes.', '**Ultrasound:** above 20,000 Hz. Bats, dolphins and dogs can hear it. Bats find insects by echoes of their own ultrasound (echolocation).'] },
      { ix: 'hearingRange' },
      { fig: 'os-bat-echo', h: 220, cap: 'A bat sends out ultrasound and hears the echo from an insect.' },
      { h3: 'Uses of ultrasound' },
      { list: ['Ultrasound scanning (USG) to see a baby in the womb and organs such as the liver and kidneys, without harmful radiation.', 'SONAR in ships to find the depth of the sea, shoals of fish and submarines.', 'Cleaning jewellery, watch parts and medical tools.', 'Breaking kidney stones into small pieces.', 'Finding cracks in metal parts of aircraft and bridges.'] }
    ] },
    { id: 'u7-l12', num: '7.12', title: 'Loudness, decibels and noise pollution', curriculum: ['C7.3'], blocks: [
      { think: 'Which sounds around your home or school make it hard to concentrate?' },
      { p: 'The **loudness** of a sound depends on its intensity, which depends on the amplitude of the wave: a bigger vibration gives a louder sound. Loudness is measured in **decibels (dB)** with a sound level meter (many phones have meter apps). The scale goes up in steps of ten: each 10 dB rise means ten times the intensity and sounds about twice as loud.' },
      { ix: 'decibelScale' },
      { p: '**Noise** is unwanted, unpleasant sound. **Noise pollution** is noise loud or long enough to harm health or disturb people. Sounds above about **85 dB** heard for hours can damage hearing permanently; sounds above about 120 dB can hurt immediately.' },
      { fig: 'os-traffic-noise', h: 240, cap: 'Crowded roads full of buses, cars and motorbikes are the biggest source of noise in South Asian cities.' },
      { table: { caption: 'Noise pollution', head: ['Causes', 'Effects', 'Ways to reduce'], rows: [['Vehicle horns and engines, pressure horns', 'Hearing loss and ringing in the ears', 'Follow no-horn rules; maintain silencers'], ['Loudspeakers at events and shops', 'Headaches, stress and high blood pressure', 'Limit loudspeaker volume and hours'], ['Construction, factories, generators', 'Poor sleep and concentration', 'Build factories away from homes; use silent generators'], ['Aircraft near airports', 'Disturbs animals and birds', 'Plant trees and hedges as noise barriers'], ['Loud music through earphones', 'Damages hearing of young people', 'Keep earphone volume below 60%, take breaks']] } },
      { p: 'Nepal’s National Sound Quality Standard, 2069 (2012) sets limits for each kind of area: for example 75 dB by day and 70 dB at night in industrial areas, 65 dB by day and 55 dB at night in commercial areas, and 50 dB by day and 40 dB at night in quiet zones near hospitals and schools. Kathmandu Valley has enforced a no-horn rule since 2017.' }
    ] }
  ],
  glossary: [
    { term: 'Heat', def: 'Energy that flows from a hotter body to a colder one.' },
    { term: 'Conduction', ne: 'सञ्चालन', def: 'Heat transfer from particle to particle without the particles moving from place to place.' },
    { term: 'Convection', ne: 'संवहन', def: 'Heat transfer in fluids by the movement of heated particles.' },
    { term: 'Radiation', ne: 'विकिरण', def: 'Heat transfer by electromagnetic waves, needing no medium.' },
    { term: 'Conductor', also: ['good conductor', 'good conductors'], def: 'A material through which heat passes easily.' },
    { term: 'Insulator', also: ['poor conductor', 'poor conductors'], def: 'A material through which heat passes slowly.' },
    { term: 'Convection current', def: 'The circular flow in a fluid as warm fluid rises and cool fluid sinks.' },
    { term: 'Wave', ne: 'तरङ्ग', def: 'A disturbance that carries energy without carrying matter.' },
    { term: 'Wavelength', def: 'The distance between two neighbouring crests or troughs (λ).' },
    { term: 'Frequency', def: 'Number of waves per second, in hertz (Hz).' },
    { term: 'Amplitude', def: 'The greatest displacement of a wave from its rest position.' },
    { term: 'Mechanical wave', def: 'A wave that needs a medium, such as sound.' },
    { term: 'Electromagnetic wave', def: 'A wave that needs no medium, such as light or infrared; travels at 3 × 10⁸ m/s.' },
    { term: 'Infrared', def: 'Electromagnetic radiation felt as heat, just beyond red light.' },
    { term: 'Greenhouse effect', def: 'Warming of the earth because gases in the atmosphere trap infrared radiation.' },
    { term: 'Global warming', def: 'The rise in the earth’s average temperature caused by extra greenhouse gases.' },
    { term: 'Concave mirror', def: 'A spherical mirror reflecting from its inner, caved-in surface; converging.' },
    { term: 'Convex mirror', def: 'A spherical mirror reflecting from its outer, bulging surface; diverging.' },
    { term: 'Principal focus', also: ['focus'], def: 'The point where parallel rays meet, or seem to come from, after reflection.' },
    { term: 'Focal length', def: 'Distance from the pole to the focus; half the radius of curvature.' },
    { term: 'Real image', def: 'An image formed where rays actually meet; can be caught on a screen; inverted.' },
    { term: 'Virtual image', def: 'An image formed where rays only seem to meet; cannot be caught on a screen; erect.' },
    { term: 'Audible sound', def: 'Sound humans can hear: about 20 Hz to 20,000 Hz.' },
    { term: 'Infrasound', def: 'Sound below 20 Hz.' },
    { term: 'Ultrasound', def: 'Sound above 20,000 Hz.' },
    { term: 'Decibel', also: ['dB'], def: 'The unit used to measure loudness of sound.' },
    { term: 'Noise pollution', def: 'Unwanted sound loud or long enough to harm health or disturb people.' }
  ],
  mistakes: [
    { title: '“Cold flows into a warm room.”', text: 'Heat flows from hot to cold. Cold is the lack of heat; warm objects lose heat to colder surroundings.' },
    { title: '“Hot air rises because heat rises.”', text: 'Warm air rises because it expands and becomes less dense than the cooler air around it.' },
    { title: '“Radiation needs air to travel.”', text: 'Radiation needs no medium. Sunlight crosses the vacuum of space.' },
    { title: '“Sound travels fastest in air.”', text: 'Sound is slowest in gases and fastest in solids.' },
    { title: '“A convex mirror can form a real image.”', text: 'A convex mirror always forms a virtual, erect, smaller image.' },
    { title: '“The greenhouse effect is always harmful.”', text: 'The natural greenhouse effect keeps the earth warm enough for life. Extra gases from human activity cause global warming.' }
  ],
  worked: [
    { title: 'Wave equation', q: 'A sound wave in air has frequency 512 Hz and wavelength 0.67 m. Find its speed.', steps: ['v = f × λ.', 'v = 512 × 0.67.', 'v ≈ **343 m/s**, the speed of sound in air at about 20 °C.'] },
    { title: 'Distance of a lightning flash', q: 'Thunder is heard 6 s after the lightning is seen. The speed of sound is 340 m/s. How far away was the lightning?', steps: ['Light arrives almost instantly, so the delay is the time sound takes.', 'Distance = speed × time = 340 × 6.', '= **2,040 m**, about 2 km.'] },
    { title: 'Echo from a cliff', q: 'A student shouts and hears the echo from a cliff 2 s later. The speed of sound is 340 m/s. How far is the cliff?', steps: ['The sound travels to the cliff and back: total distance = 340 × 2 = 680 m.', 'Distance to the cliff = 680 ÷ 2 = **340 m**.'] },
    { title: 'Concave mirror image', q: 'An object is placed 30 cm in front of a concave mirror of focal length 10 cm. Describe the image.', steps: ['f = 10 cm, so C is at R = 2f = 20 cm.', 'The object at 30 cm is beyond C.', 'So the image is between F and C: real, inverted and smaller.', 'With the mirror formula 1/f = 1/u + 1/v: 1/v = 1/10 − 1/30 = 2/30, v = 15 cm in front of the mirror.'] }
  ],
  practice: [
    { id: 'u7-q1', type: 'mcq', codes: ['C7.1.1'], ca: true, assess: ['C7-S1'], q: 'Which is the best conductor of heat?', options: ['Wood', 'Plastic', 'Copper', 'Wool'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Copper, a metal, conducts heat best.' },
    { id: 'u7-q2', type: 'mcq', codes: ['C7.1.1'], q: 'Cooking pots have plastic or wooden handles because these are:', options: ['Good conductors', 'Poor conductors', 'Shiny', 'Heavy'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Poor conductors keep the handle cool.' },
    { id: 'u7-q3', type: 'mcq', codes: ['C7.1.2'], ca: true, assess: ['C7-S2'], q: 'Ventilators are fixed near the top of walls because:', options: ['Warm used air rises and escapes', 'Cold air rises', 'Light enters better', 'They are easier to clean'], answer: 0, fbOk: 'Correct. This is convection.', fbNo: 'Not quite. Warm air rises by convection and leaves through high ventilators.' },
    { id: 'u7-q4', type: 'tf', codes: ['C7.1.3'], q: 'Heat from the Sun reaches the earth by convection.', answer: false, fbOk: 'Correct. Space is a vacuum, so only radiation works.', fbNo: 'Not quite. It reaches us by radiation; convection needs a fluid.' },
    { id: 'u7-q5', type: 'mcq', codes: ['C7.1.4'], ca: true, assess: ['C7-S3'], q: 'Which surface absorbs radiant heat best?', options: ['Shiny white', 'Shiny silver', 'Dull black', 'Polished aluminium'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Dull black surfaces absorb best.' },
    { id: 'u7-q6', type: 'mcq', codes: ['C7.1.4'], q: 'Which of these is a mechanical wave?', options: ['Light', 'X-rays', 'Sound', 'Radio waves'], answer: 2, fbOk: 'Correct. Sound needs a medium.', fbNo: 'Not quite. Sound is mechanical; the others are electromagnetic.' },
    { id: 'u7-q7', type: 'fill', codes: ['C7.1.4'], q: 'A water wave has frequency 2 Hz and wavelength 1.5 m. Its speed in m/s? (number only)', answers: ['3', '3.0'], fbOk: 'Correct. v = 2 × 1.5 = 3 m/s.', fbNo: 'Not quite. v = f × λ = 2 × 1.5 = 3 m/s.' },
    { id: 'u7-q8', type: 'short', codes: ['C7.1.5'], ca: true, assess: ['C7-S4'], q: 'How does a thermos flask reduce heat transfer by conduction, convection and radiation?', model: 'Each part blocks a method of heat transfer.', points: ['The vacuum between the walls stops conduction and convection.', 'The silvered surfaces reflect radiation.', 'The stopper and supports are poor conductors and stop convection at the top.'] },
    { id: 'u7-q9', type: 'short', codes: ['C7.1.6'], ca: true, assess: ['C7-S5'], q: 'What is the greenhouse effect? Give two effects of global warming in Nepal.', model: 'Greenhouse gases in the atmosphere trap infrared radiation from the earth, keeping it warm.', points: ['Glaciers melting and glacial lakes growing (risk of outburst floods).', 'More erratic rain, floods, landslides and droughts.', 'Changes in crops and species moving uphill.'] },
    { id: 'u7-q10', type: 'mcq', codes: ['C7.2.1'], ca: true, assess: ['C7-S6'], q: 'The distance from the pole to the principal focus of a mirror is the:', options: ['Radius of curvature', 'Focal length', 'Aperture', 'Principal axis'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It is the focal length (f = R ÷ 2).' },
    { id: 'u7-q11', type: 'mcq', codes: ['C7.2.2'], q: 'An object is placed between F and P of a concave mirror. The image is:', options: ['Real, inverted, smaller', 'Real, inverted, same size', 'Virtual, erect, enlarged', 'Virtual, erect, smaller'], answer: 2, fbOk: 'Correct. This is how a make-up mirror works.', fbNo: 'Not quite. Inside F, a concave mirror gives a virtual, erect, enlarged image.' },
    { id: 'u7-q12', type: 'mcq', codes: ['C7.2.2'], q: 'Which mirror is used as the side mirror of a motorcycle?', options: ['Plane', 'Concave', 'Convex', 'None'], answer: 2, fbOk: 'Correct. It gives a wide view and an upright image.', fbNo: 'Not quite. A convex mirror gives a wider field of view.' },
    { id: 'u7-q13', type: 'mcq', codes: ['C7.3'], ca: true, assess: ['C7-S7'], q: 'The audible range of a human is about:', options: ['2 Hz to 2,000 Hz', '20 Hz to 20,000 Hz', '200 Hz to 200,000 Hz', '20,000 Hz and above'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. About 20 Hz to 20,000 Hz.' },
    { id: 'u7-q14', type: 'fill', codes: ['C7.3'], q: 'A sound of frequency 340 Hz travels at 340 m/s. Its wavelength in m? (number only)', answers: ['1', '1.0'], fbOk: 'Correct. λ = v ÷ f = 1 m.', fbNo: 'Not quite. λ = v ÷ f = 340 ÷ 340 = 1 m.' },
    { id: 'u7-q15', type: 'short', codes: ['C7.3'], ca: true, assess: ['C7-S8'], q: 'Write two causes, two effects and two ways to reduce noise pollution.', model: 'For example:', points: ['Causes: vehicle horns and engines; loudspeakers; construction.', 'Effects: hearing loss; stress, headaches and poor sleep.', 'Reduce: no-horn rules; limit loudspeakers; plant trees; keep factories away from homes.'] }
  ],
  tasks: [],
  revision: { codes: ['C7.1.1', 'C7.1.2', 'C7.1.3', 'C7.1.4', 'C7.1.5', 'C7.1.6', 'C7.2.1', 'C7.2.2', 'C7.3'], groups: [
    { h: 'Heat transfer', points: ['Conduction: particle to particle; metals best; trapped air insulates.', 'Convection: fluid moves; currents; breezes, monsoon, ventilators.', 'Radiation: EM (infrared) waves; no medium; dull black absorbs and emits best, shiny white reflects.'] },
    { h: 'Waves', points: ['Carry energy, not matter. v = fλ; T = 1/f.', 'Mechanical need a medium (sound); EM do not (light, infrared), 3 × 10⁸ m/s.', 'Transverse (rope, light) and longitudinal (sound).'] },
    { h: 'Thermos and greenhouse', points: ['Thermos: vacuum (conduction, convection), silvering (radiation), stopper.', 'Greenhouse: short-wave in, long-wave trapped.', 'Greenhouse gases: CO₂, CH₄, N₂O, water vapour. CO₂ 426.8 ppm in 2025 (WMO).'] },
    { h: 'Spherical mirrors', points: ['Pole, C, R, principal axis, F, f = R/2.', 'Concave: real inverted images beyond F; virtual enlarged inside F.', 'Convex: always virtual, erect, smaller.', 'Uses: concave for torches, make-up, solar cookers; convex for vehicle and road-bend mirrors.'] },
    { h: 'Sound', points: ['Longitudinal mechanical wave; solids > liquids > gases; about 340 m/s in air.', 'Audible 20–20,000 Hz; infrasound below; ultrasound above (USG, SONAR, bats).', 'Loudness in decibels; above 85 dB for long harms hearing.', 'Nepal standard 2069: industrial 75/70, commercial 65/55, quiet 50/40 dB.'] }] }
};
Object.assign(H.KEYS, {
  'u7-l1': ['Heat moves by conduction, convection and radiation.', 'Conduction passes energy particle to particle; metals conduct best.'],
  'u7-l2': ['Warm fluid rises, cool fluid sinks: convection currents.', 'Convection drives breezes, clouds and the monsoon.'],
  'u7-l3': ['Radiation needs no medium; it crosses space from the Sun.', 'Dull black absorbs and emits best; shiny white reflects.'],
  'u7-l4': ['Waves carry energy, not matter: v = f × λ.', 'Mechanical waves need a medium; electromagnetic waves do not.'],
  'u7-l5': ['Vacuum stops conduction and convection; silvering stops radiation.', 'A thermos keeps hot things hot and cold things cold.'],
  'u7-l6': ['Glass lets sunlight in but traps infrared: a greenhouse stays warm.', 'Extra CO₂ and methane cause global warming.'],
  'u7-l7': ['Concave mirrors converge light; convex mirrors spread it.', 'Pole, centre of curvature, focus; f = R ÷ 2.'],
  'u7-l8': ['Draw two of three rays: parallel, through F, through C.', 'Real images are inverted; virtual images are upright.'],
  'u7-l9': ['Concave: torches, make-up mirrors, solar cookers.', 'Convex: vehicle mirrors, road-bend and shop security mirrors.'],
  'u7-l10': ['Sound is a mechanical wave: fastest in solids, about 340 m/s in air.', 'v = f × λ; echo distance = v × t ÷ 2.'],
  'u7-l11': ['Humans hear about 20 Hz to 20,000 Hz.', 'Below is infrasound; above is ultrasound (bats, USG, SONAR).'],
  'u7-l12': ['Loudness is measured in decibels.', 'Long exposure above 85 dB damages hearing; noise pollution can be reduced.']
});

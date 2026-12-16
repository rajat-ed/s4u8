/* =====================================================================
   MODULE 8 Electricity and Magnetism (C8.1.1–C8.2.4, 10 hours)
   ===================================================================== */
UNITS[7] = {
  n: 8, title: 'Electricity and Magnetism',
  lessons: [
    { id: 'u8-l1', num: '8.1', title: 'Natural and artificial magnets', ne: 'चुम्बक', curriculum: ['C8.1.1'], blocks: [
      { think: 'A fridge magnet sticks to the door but not to a wooden table. What is different about the door?' },
      { p: 'A **magnet** is a substance that attracts iron, nickel, cobalt and some of their alloys (**magnetic substances**). Paper, wood, plastic, copper and aluminium are not attracted (**non-magnetic substances**).' },
      { p: 'A **natural magnet** is found in nature. The oldest known is **lodestone** (magnetite, Fe₃O₄), a black iron ore. It is weak and has an irregular shape. An **artificial magnet** is made by people from iron, steel or special alloys; it can be made strong and in any shape.' },
      { table: { caption: 'Natural and artificial magnets', head: ['Natural magnet', 'Artificial magnet'], rows: [['Found in nature (lodestone)', 'Made by people'], ['Irregular shape', 'Any shape: bar, horseshoe, U-shaped, needle, ring, disc'], ['Weak', 'Can be made very strong'], ['Magnetism cannot be changed', 'Strength can be controlled; electromagnets can be switched on and off'], ['Few uses', 'Many uses']] } },
      { h3: 'Properties of a magnet' },
      { list: ['Its attraction is strongest at the two ends, the **poles**.', 'A freely hanging magnet always comes to rest pointing north–south. The end pointing north is the **north pole (N)**.', '**Like poles repel; unlike poles attract.** Repulsion is the sure test of a magnet.', 'Poles always come in pairs: cutting a magnet in half gives two smaller magnets, each with N and S.', 'The region around a magnet where its force acts is its **magnetic field**, shown by field lines from N to S.'] },
      { fig: 'os-iron-filings', h: 230, cap: 'Iron filings line up along the magnetic field lines around a coil carrying current (left) and a bar magnet (right).' },
      { ix: 'magnetSort' }, { ix: 'magnet3D' },
      { h3: 'Uses of magnets' },
      { list: ['Compasses for finding direction.', 'Electric motors in fans, pumps and vehicles; generators in hydropower stations.', 'Loudspeakers, earphones, microphones and mobile phone vibration motors.', 'Electromagnets in cranes that lift scrap iron, in electric bells and in MRI scanners in hospitals.', 'Magnetic door catches, fridge seals, toys and separating iron from waste.'] }
    ] },
    { id: 'u8-l2', num: '8.2', title: 'Molecular theory and loss of magnetism', curriculum: ['C8.1.2', 'C8.1.3'], blocks: [
      { p: 'Why can iron become a magnet while copper cannot? The **molecular theory of magnetism** (Weber and Ewing) explains it:' },
      { list: ['Every molecule of a magnetic substance is itself a tiny magnet, with its own N and S poles.', 'In an unmagnetised piece, these molecular magnets point in all directions, so their effects cancel out.', 'When the piece is magnetised, for example by stroking it with a magnet or placing it in a coil carrying current, the molecular magnets line up in one direction. Their effects add up, and the piece becomes a magnet.', 'At the ends, free poles of the aligned molecular magnets form the N and S poles. In the middle, N and S poles of neighbours cancel, so the middle attracts almost nothing.'] },
      { fig: 'os-domains', h: 220, cap: 'Modern physics describes regions called domains: random in unmagnetised iron (a), lined up in a magnet (b). This supports the molecular theory.' },
      { ix: 'domainSim' },
      { h3: 'Loss of magnetism (demagnetisation)' },
      { p: '**Demagnetisation** is the loss of magnetism. Anything that disturbs the alignment of the molecular magnets weakens a magnet:' },
      { list: ['**Heating** strongly: particles vibrate and the alignment breaks. Iron loses its magnetism completely above about 770 °C (its Curie temperature).', '**Hammering or dropping** repeatedly.', 'Placing it in a coil carrying **alternating current** and slowly pulling it out.', 'Storing it **wrongly**, with like poles together, or near another strong magnet.', '**Ageing:** soft iron loses magnetism quickly; steel and modern alloys keep it for years.'] },
      { p: 'To keep magnets strong, store bar magnets in pairs with unlike poles side by side and soft-iron **keepers** across the ends; store horseshoe magnets with a keeper across the poles; do not drop, hammer or heat them.' },
      { fig: 'os-magnetise', h: 160, cap: 'An iron bar between magnet poles, tapped gently, becomes a magnet as its domains line up.' }
    ] },
    { id: 'u8-l3', num: '8.3', title: 'Earth’s magnetism', curriculum: ['C8.1.4'], blocks: [
      { think: 'A compass needle always points north. What is pulling it?' },
      { p: 'The earth behaves as if a huge bar magnet were buried inside it. This is **earth’s magnetism** (terrestrial magnetism). It is produced by currents of molten iron in the earth’s outer core.' },
      { list: ['The earth’s **magnetic south pole** lies near the **geographic North Pole**. That is why the north pole of a compass needle, attracted to it, points north.', 'The magnetic poles are not exactly at the geographic poles; the angle between true north and the compass direction is called **declination**. In Nepal it is very small, under 1°.', 'The magnetic poles slowly move: the north magnetic pole has drifted from Canada towards Siberia over the past century.'] },
      { ix: 'earthField' }, { ix: 'earthMag3D' },
      { table: { caption: 'Earth and a bar magnet', head: ['Earth', 'Bar magnet'], rows: [['A huge magnet with a weak field', 'A small magnet with a strong field near it'], ['Magnetism caused by currents of molten iron in the core', 'Magnetism caused by aligned molecular magnets'], ['Its magnetic S pole is near the geographic North Pole', 'Its N pole points to the earth’s north'], ['Poles slowly move and have reversed many times in history', 'Poles stay fixed'], ['Field protects the earth from charged particles from the Sun', 'Field used for compasses and machines']] } },
      { fig: 'os-aurora', h: 220, cap: 'Auroras: the earth’s magnetic field guides charged particles from the Sun towards the poles, where they make the sky glow.' },
      { p: 'Uses: compasses guide trekkers, pilots and sailors; smartphones contain a tiny magnetometer used by map apps; migrating birds and sea turtles use the earth’s field to navigate.' }
    ] },
    { id: 'u8-l4', num: '8.4', title: 'Household wiring', curriculum: ['C8.2.1'], blocks: [
      { think: 'When a fuse blows in one room, why do the lights in other rooms usually stay on?' },
      { p: 'Electricity reaches homes in Nepal from the Nepal Electricity Authority at **230 V, 50 Hz** alternating current. The cable from the pole enters the house and passes through a set of devices in a fixed order before reaching the lights and sockets.' },
      { ix: 'wiringOrder' },
      { table: { caption: 'Parts of household wiring', head: ['Part', 'Work'], rows: [['Service cable', 'Brings electricity from the pole to the house'], ['Electric (energy) meter', 'Measures the electrical energy used, in units (1 unit = 1 kilowatt-hour)'], ['Main switch', 'Cuts off all power to the house in an emergency or for repairs'], ['Distribution board (DB)', 'Divides the supply into separate circuits for different rooms or uses'], ['Fuse', 'A thin wire that melts and breaks the circuit if too much current flows; must be replaced after it blows'], ['MCB (miniature circuit breaker)', 'An automatic switch that trips when the current is too high; it can be reset'], ['Switch', 'Turns one light or appliance on or off; fitted in the live wire'], ['Bulb and holder', 'The bulb gives light; the holder connects it'], ['Socket', 'Lets appliances be plugged in; has live, neutral and earth holes']] } },
      { p: 'Each room or group of appliances is a separate circuit connected in **parallel**, so each gets the full 230 V and works independently. Heavy appliances such as geysers, rice cookers and heaters get circuits with thicker wires and their own MCB. An **ELCB or RCCB** (earth leakage circuit breaker) can be added to cut power within a fraction of a second if current leaks through a person.' }
    ] },
    { id: 'u8-l5', num: '8.5', title: 'Live, neutral and earth wires; wiring a plug', curriculum: ['C8.2.2', 'C8.2.3'], blocks: [
      { p: 'Household wiring uses three wires, each with its own colour so they cannot be confused.' },
      { table: { caption: 'Live, neutral and earth wires', head: ['Wire', 'Common colour in Nepal', 'International (IEC) colour', 'Job'], rows: [['Live (phase)', 'Red', 'Brown', 'Carries current at 230 V to the appliance. Dangerous to touch.'], ['Neutral', 'Black', 'Blue', 'Completes the circuit back to the supply, near 0 V.'], ['Earth', 'Green', 'Green with yellow stripes', 'Connects the metal body of an appliance to the ground for safety.']] } },
      { p: 'If a live wire touches the metal body of an iron, fridge or washing machine, the **earth wire** gives the current an easy path to the ground. A large current flows, the fuse blows or the MCB trips, and the person touching the appliance is protected.' },
      { fig: 'os-earth-safety', h: 320, cap: 'Without a working earth wire, current can flow through a person who touches a faulty appliance (top). With a good earth connection, the breaker cuts the power (bottom).' },
      { h3: 'Wiring a three-pin plug' },
      { olist: ['Switch off and unplug. Open the plug by loosening the centre screw.', 'Strip about 1 cm of insulation from each wire; twist the strands so none stick out.', 'Connect the **earth** (green or green-yellow) to the top, largest pin marked E or ⏚.', 'Connect the **live** (red or brown) to the pin marked L, usually on the right when you look at the open plug from the back, with the fuse if there is one.', 'Connect the **neutral** (black or blue) to the pin marked N.', 'Tighten the cord grip over the outer cable sheath, not over the coloured wires. Close the plug.'] },
      { ix: 'plugWire' },
      { fig: 'os-three-pin-plug', h: 230, cap: 'A three-pin plug and socket connect the live, neutral and earth wires of an appliance to the household circuit.' },
      { box: { type: 'mistake', title: 'Safety', text: 'Never touch wires with wet hands. Do not overload one socket with many adapters. Replace cracked plugs and damaged cords. Repairs to house wiring must be done by a licensed electrician with the main switch off.' } }
    ] },
    { id: 'u8-l6', num: '8.6', title: 'Connecting a bulb circuit', curriculum: ['C8.2.4'], blocks: [
      { p: 'A simple lighting circuit uses a bulb, a holder, a switch and wires. The **switch must be in the live wire**, so that when it is off, the bulb holder is not live and is safe to touch when changing the bulb.' },
      { olist: ['Connect the live wire from the supply to one terminal of the switch.', 'Connect the other switch terminal to one terminal of the bulb holder.', 'Connect the neutral wire to the other terminal of the bulb holder.', 'Fit the bulb and switch on.'] },
      { h3: 'Series and parallel' },
      { p: 'In a **series** circuit, bulbs are joined one after another in a single loop: the same current flows through all, the voltage is shared, each bulb is dimmer, and if one bulb fuses all go out (as in old decorative lights). In a **parallel** circuit, each bulb has its own path across the supply: each gets the full voltage, glows fully, and can be switched on or off separately. Houses are wired in parallel.' },
      { ix: 'circuitSim' },
      { fig: 'os-series-parallel', h: 260, cap: 'Resistors (or bulbs) joined in series (a) and in parallel (b).' }
    ] }
  ],
  glossary: [
    { term: 'Magnet', ne: 'चुम्बक', def: 'A substance that attracts iron, nickel and cobalt and points north–south when hung freely.' },
    { term: 'Lodestone', def: 'A natural magnet: the iron ore magnetite.' },
    { term: 'Magnetic pole', also: ['poles'], def: 'One of the two ends of a magnet where attraction is strongest.' },
    { term: 'Magnetic field', def: 'The region around a magnet where its force acts.' },
    { term: 'Electromagnet', def: 'A temporary magnet made by passing current through a coil around soft iron.' },
    { term: 'Molecular theory of magnetism', def: 'Each molecule of a magnetic substance is a tiny magnet; magnetisation lines them up.' },
    { term: 'Demagnetisation', def: 'Loss of magnetism, for example by heating or hammering.' },
    { term: 'Keeper', also: ['keepers'], def: 'A piece of soft iron placed across magnet poles to keep the magnet strong.' },
    { term: 'Earth’s magnetism', def: 'The earth’s behaviour as a giant magnet, caused by currents in its molten core.' },
    { term: 'Declination', def: 'The angle between true north and the direction a compass points.' },
    { term: 'Energy meter', also: ['electric meter'], def: 'A device that measures electrical energy used, in units (kWh).' },
    { term: 'Distribution board', def: 'The box that divides the supply into separate circuits.' },
    { term: 'Fuse', def: 'A safety wire that melts and breaks the circuit when the current is too high.' },
    { term: 'MCB', def: 'Miniature circuit breaker: an automatic switch that trips on too much current and can be reset.' },
    { term: 'Live wire', also: ['phase'], def: 'The wire that carries current at 230 V to an appliance.' },
    { term: 'Neutral wire', def: 'The wire that completes the circuit back to the supply.' },
    { term: 'Earth wire', def: 'The safety wire connecting an appliance’s metal body to the ground.' },
    { term: 'Series circuit', def: 'A circuit with one path; the same current flows through every part.' },
    { term: 'Parallel circuit', def: 'A circuit with separate branches, each across the full supply voltage.' }
  ],
  mistakes: [
    { title: '“Magnets attract all metals.”', text: 'Magnets attract iron, nickel, cobalt and some alloys. Copper, aluminium, gold and silver are not attracted.' },
    { title: '“The earth’s magnetic north pole is at the North Pole.”', text: 'The pole near the geographic North Pole is a magnetic south pole, which attracts the N pole of a compass.' },
    { title: '“Attraction proves something is a magnet.”', text: 'A magnet attracts plain iron too. Only repulsion proves both objects are magnets.' },
    { title: '“The switch can go in either wire.”', text: 'The switch must be in the live wire; otherwise the bulb holder stays live when the switch is off.' },
    { title: '“A blown fuse can be replaced with any thick wire.”', text: 'A thicker wire will not melt in time and the wiring may catch fire. Use a fuse of the correct rating, or an MCB.' }
  ],
  worked: [
    { title: 'Testing for a magnet', q: 'You have two identical-looking metal bars. One is a magnet. Using only the two bars, how can you tell which?', steps: ['Bring the end of bar A near the middle of bar B.', 'If they attract strongly, A is the magnet: the middle of a magnet attracts almost nothing, but a magnet’s pole attracts any part of plain iron.', 'If there is little attraction, swap them: B is the magnet.'] },
    { title: 'Units of electricity', q: 'A 1,000 W heater is used for 3 hours a day for 30 days. How many units does it use? At Rs 10 per unit, what is the cost?', steps: ['Energy = power × time = 1 kW × 3 h × 30 = 90 kWh.', '1 kWh = 1 unit, so it uses **90 units**.', 'Cost = 90 × Rs 10 = **Rs 900** (example rate).'] }
  ],
  practice: [
    { id: 'u8-q1', type: 'mcq', codes: ['C8.1.1'], ca: true, assess: ['C8-S1'], q: 'Which of these is a natural magnet?', options: ['Bar magnet', 'Lodestone', 'Electromagnet', 'Horseshoe magnet'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Lodestone (magnetite) is the natural magnet.' },
    { id: 'u8-q2', type: 'mcq', codes: ['C8.1.1'], q: 'Which material is attracted by a magnet?', options: ['Copper', 'Aluminium', 'Nickel', 'Plastic'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Nickel is magnetic; the others are not.' },
    { id: 'u8-q3', type: 'tf', codes: ['C8.1.1'], q: 'Like poles attract each other.', answer: false, fbOk: 'Correct. Like poles repel.', fbNo: 'Not quite. Like poles repel; unlike poles attract.' },
    { id: 'u8-q4', type: 'short', codes: ['C8.1.2'], ca: true, assess: ['C8-S2'], q: 'Explain magnetisation using the molecular theory.', model: 'Each molecule of a magnetic substance is a tiny magnet.', points: ['Unmagnetised: molecular magnets point randomly and cancel out.', 'Magnetised: they line up in one direction, so their effects add.', 'Free poles at the ends form the N and S poles.'] },
    { id: 'u8-q5', type: 'mcq', codes: ['C8.1.3'], q: 'Which of these does NOT cause a magnet to lose magnetism?', options: ['Heating it strongly', 'Hammering it', 'Storing it with a keeper', 'Dropping it often'], answer: 2, fbOk: 'Correct. A keeper helps a magnet keep its magnetism.', fbNo: 'Not quite. Keepers preserve magnetism; the others destroy it.' },
    { id: 'u8-q6', type: 'mcq', codes: ['C8.1.4'], ca: true, assess: ['C8-S3'], q: 'The north pole of a compass needle points north because:', options: ['The earth’s magnetic north pole is there', 'A magnetic south pole lies near the geographic North Pole', 'Of the Sun', 'Of the earth’s rotation'], answer: 1, fbOk: 'Correct. Unlike poles attract.', fbNo: 'Not quite. A magnetic south pole lies near the geographic North Pole and attracts the needle’s N pole.' },
    { id: 'u8-q7', type: 'mcq', codes: ['C8.2.1'], ca: true, assess: ['C8-S4'], q: 'Which device measures the electricity used in a home?', options: ['Main switch', 'Energy meter', 'MCB', 'Socket'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The energy meter measures units (kWh) used.' },
    { id: 'u8-q8', type: 'mcq', codes: ['C8.2.1'], q: 'An MCB is better than a fuse because it:', options: ['Never trips', 'Can be reset after it trips', 'Uses no electricity', 'Increases the voltage'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. An MCB can be switched back on after the fault is fixed.' },
    { id: 'u8-q9', type: 'mcq', codes: ['C8.2.2'], ca: true, assess: ['C8-S5'], q: 'The earth wire is connected to:', options: ['The switch', 'The metal body of the appliance', 'The bulb filament', 'The neutral pin only'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It connects the metal body to the ground for safety.' },
    { id: 'u8-q10', type: 'mcq', codes: ['C8.2.3'], ca: true, assess: ['C8-S6'], q: 'In a three-pin plug, the top, largest pin is for the:', options: ['Live wire', 'Neutral wire', 'Earth wire', 'Fuse'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. The largest pin is the earth.' },
    { id: 'u8-q11', type: 'mcq', codes: ['C8.2.4'], q: 'Why are household lights connected in parallel?', options: ['To share the voltage', 'So each works independently with full voltage', 'To use less wire', 'So all go off together'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. In parallel each light gets 230 V and can be switched separately.' },
    { id: 'u8-q12', type: 'tf', codes: ['C8.2.4'], q: 'The switch of a bulb should be connected in the neutral wire.', answer: false, fbOk: 'Correct. It goes in the live wire.', fbNo: 'Not quite. Switches go in the live wire, so the bulb is safe when switched off.' }
  ],
  tasks: [],
  revision: { codes: ['C8.1.1', 'C8.1.2', 'C8.1.3', 'C8.1.4', 'C8.2.1', 'C8.2.2', 'C8.2.3', 'C8.2.4'], groups: [
    { h: 'Magnets', points: ['Natural: lodestone. Artificial: bar, horseshoe, needle, electromagnet.', 'Poles N and S; like repel, unlike attract; repulsion proves a magnet.', 'Attracts iron, nickel, cobalt.'] },
    { h: 'Molecular theory', points: ['Molecules are tiny magnets: random = unmagnetised; aligned = magnet.', 'Lost by heating, hammering, dropping, AC coil, wrong storage. Keep with keepers.'] },
    { h: 'Earth’s magnetism', points: ['Molten iron currents in the core.', 'Magnetic S pole near geographic North Pole; declination in Nepal under 1°.', 'Compass, phones, birds; aurora.'] },
    { h: 'House wiring', points: ['230 V, 50 Hz. Order: service cable → meter → main switch → distribution board → fuse/MCB → switch → bulb or socket.', '1 unit = 1 kWh.', 'Rooms in parallel.'] },
    { h: 'Wires and plug', points: ['Live: red/brown. Neutral: black/blue. Earth: green or green-yellow.', 'Earth pin: top, largest. Switch in the live wire.', 'Series: one path, bulbs share voltage. Parallel: independent, full voltage.'] }] }
};
Object.assign(H.KEYS, {
  'u8-l1': ['Lodestone is natural; bar, horseshoe and electromagnets are artificial.', 'Like poles repel, unlike poles attract.'],
  'u8-l2': ['Molecules of iron are tiny magnets; magnetising lines them up.', 'Heating, hammering and dropping destroy the alignment.'],
  'u8-l3': ['The earth acts like a giant bar magnet.', 'A magnetic south pole lies near the geographic North Pole.'],
  'u8-l4': ['Meter → main switch → distribution board → fuse or MCB → switches and sockets.', 'Each room is a separate parallel circuit at 230 V.'],
  'u8-l5': ['Live (red or brown), neutral (black or blue), earth (green or green-yellow).', 'The earth wire protects you if a live wire touches a metal case.'],
  'u8-l6': ['The switch goes in the live wire.', 'Series: one path; parallel: independent branches, as in houses.']
});

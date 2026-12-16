/* =====================================================================
   MODULE 6 Force and Motion (C6.1.1–C6.3, 15 hours)
   ===================================================================== */
UNITS[5] = {
  n: 6, title: 'Force and Motion',
  lessons: [
    { id: 'u6-l1', num: '6.1', title: 'Relative motion', curriculum: ['C6.1.1'], blocks: [
      { think: 'You sit in a bus at Kalanki. The bus beside you starts moving, and for a moment you feel that your own bus is rolling backwards. Why?' },
      { p: 'An object is in **motion** if its position changes with time compared with something else, called the **reference point** (or frame of reference). An object is at **rest** if its position does not change compared with that reference point.' },
      { p: 'Rest and motion are **relative**: they depend on the observer. A passenger sitting in a moving bus is at rest compared with the bus and the other passengers, but moving compared with the trees and houses outside. This is **relative motion**.' },
      { ix: 'relMotion' },
      { h3: 'Relative speed' },
      { list: ['Two vehicles moving in the **same direction**: relative speed = difference of their speeds. A bus at 60 km/h passing a truck at 40 km/h moves away from it at 20 km/h.', 'Two vehicles moving in **opposite directions**: relative speed = sum of their speeds. Cars at 50 km/h and 40 km/h approaching each other close the gap at 90 km/h.', 'Everything on earth is moving with the earth, which spins and orbits the Sun at about 30 km/s, yet we feel at rest because we move with it.'] }
    ] },
    { id: 'u6-l2', num: '6.2', title: 'Average velocity', curriculum: ['C6.1.2'], blocks: [
      { think: 'A bus from Kathmandu to Pokhara stops, speeds up, slows down for bends and takes 7 hours for about 200 km. What single number describes how fast it went?' },
      { p: '**Speed** is the distance moved in one second. **Velocity** is speed in a stated direction. Both are measured in metres per second (**m/s**) or kilometres per hour (km/h). To change km/h into m/s, multiply by 1000 ÷ 3600, that is divide by 3.6.' },
      { p: 'Real journeys are rarely at one steady velocity. The **average velocity** is the total displacement divided by the total time taken:' },
      { box: { type: 'updated', title: 'Average velocity', text: 'Average velocity = total displacement ÷ total time. If the velocity changes evenly from an initial velocity u to a final velocity v, then average velocity = (u + v) ÷ 2.' } },
      { ix: 'avgCalc' },
      { p: 'For a car whose velocity rises steadily from 10 m/s to 30 m/s, the average velocity is (10 + 30) ÷ 2 = 20 m/s. The formula (u + v) ÷ 2 works only when the velocity changes at a steady rate; for stop-and-go journeys use total distance ÷ total time.' }
    ] },
    { id: 'u6-l3', num: '6.3', title: 'Acceleration', curriculum: ['C6.1.3'], blocks: [
      { think: 'A ball dropped from a roof falls faster and faster. How much faster does it get each second?' },
      { p: '**Acceleration** is the rate of change of velocity: how much the velocity changes in one second. If a body’s velocity changes from u to v in time t:' },
      { box: { type: 'updated', title: 'Acceleration', text: 'a = (v − u) ÷ t. The unit is metres per second per second, written m/s².' } },
      { list: ['If velocity increases, acceleration is positive.', 'If velocity decreases, acceleration is negative; this is called **retardation** or deceleration.', 'If velocity stays the same, acceleration is zero (uniform velocity).', 'A freely falling object near the earth accelerates at about **9.8 m/s²** (acceleration due to gravity, g), ignoring air resistance.'] },
      { ix: 'accelSim' },
      { p: 'Example: a motorcycle starts from rest (u = 0) and reaches 20 m/s in 8 s. a = (20 − 0) ÷ 8 = 2.5 m/s². Each second its velocity grows by 2.5 m/s.' }
    ] },
    { id: 'u6-l4', num: '6.4', title: 'Levers and their types', ne: 'उत्तोलक', curriculum: ['C6.2'], blocks: [
      { think: 'Why can you open a tight lid easily with the end of a spoon, but not with your fingernail?' },
      { p: 'A **simple machine** makes work easier by changing the size or direction of a force. A **lever** is a rigid bar that turns about a fixed point. It has three parts:' },
      { list: ['**Fulcrum (F):** the fixed point about which it turns.', '**Load (L):** the weight or resistance to be moved.', '**Effort (E):** the force we apply.', 'The distance from the fulcrum to the load is the **load arm**; from the fulcrum to the effort is the **effort arm**.'] },
      { fig: 'os-nail-puller', h: 260, cap: 'A nail puller: the long handle (effort arm) and short end (load arm) let a small push pull out a nail.' },
      { h3: 'Three classes of lever' },
      { table: { caption: 'Classes of lever', head: ['Class', 'What is in the middle', 'Examples'], rows: [['First class', 'Fulcrum (between load and effort)', 'See-saw, scissors, pliers, crowbar, beam balance, hand pump'], ['Second class', 'Load (between fulcrum and effort)', 'Wheelbarrow, nutcracker, bottle opener, door'], ['Third class', 'Effort (between fulcrum and load)', 'Tongs, tweezers, fishing rod, broom, human forearm']] } },
      { ix: 'leverClass' },
      { fig: 'os-foot-lever', h: 260, cap: 'Standing on tiptoe uses the foot as a second-class lever: the ball of the foot is the fulcrum, the body’s weight is the load and the calf muscle pulls up the heel.' }
    ] },
    { id: 'u6-l5', num: '6.5', title: 'Principle of the lever, MA, VR and efficiency', curriculum: ['C6.2'], blocks: [
      { p: 'A lever balances when the turning effect on one side equals the turning effect on the other. This is the **principle of the lever** (principle of moments):' },
      { box: { type: 'updated', title: 'Principle of the lever', text: 'Load × load arm = effort × effort arm' } },
      { ix: 'leverSim' },
      { h3: 'Mechanical advantage, velocity ratio and efficiency' },
      { table: { caption: 'Measures of a simple machine', head: ['Quantity', 'Formula', 'Meaning'], rows: [['Mechanical advantage (MA)', 'MA = load ÷ effort', 'How many times the machine multiplies the effort'], ['Velocity ratio (VR)', 'VR = effort distance ÷ load distance (= effort arm ÷ load arm for a lever)', 'How far the effort moves compared with the load'], ['Efficiency (η)', 'η = output work ÷ input work × 100% = MA ÷ VR × 100%', 'How much of the work we put in is useful']] } },
      { p: 'Output work = load × load distance; input work = effort × effort distance. Friction and the weight of the lever waste some work, so real efficiency is always less than 100%, and MA is less than VR.' },
      { ix: 'machineCalc' },
      { p: 'Second-class levers always have MA greater than 1 (they multiply force). Third-class levers have MA less than 1 but gain speed and distance: a small movement of the biceps moves the hand a long way.' }
    ] },
    { id: 'u6-l6', num: '6.6', title: 'Pressure', ne: 'चाप', curriculum: ['C6.3'], blocks: [
      { think: 'Why does a sharp knife cut better than a blunt one, even when you push with the same force?' },
      { p: '**Pressure** is the force acting perpendicularly on unit area of a surface.' },
      { box: { type: 'updated', title: 'Pressure', text: 'P = F ÷ A. The SI unit is newton per square metre (N/m²), called the pascal (Pa). 1 Pa = 1 N/m².' } },
      { p: 'The same force gives more pressure on a small area and less on a large area.' },
      { ix: 'pressureSim' },
      { table: { caption: 'Pressure in daily life', head: ['Small area, high pressure', 'Large area, low pressure'], rows: [['Sharp knife and axe edges cut easily', 'Wide straps on school bags are comfortable'], ['Nails and pins have pointed tips', 'Trucks and tractors have many wide tyres'], ['Stiletto heels sink into soft ground', 'Camels’ wide feet do not sink in sand'], ['A pointed nail goes into wood easily', 'Buildings have wide foundations'], ['Birds’ claws grip branches', 'People lie flat to cross thin ice or mud']] } }
    ] },
    { id: 'u6-l7', num: '6.7', title: 'Pressure in liquids', curriculum: ['C6.3'], blocks: [
      { p: 'Liquids have weight, so they press on the bottom and sides of their containers and on anything inside them.' },
      { list: ['Liquid pressure **increases with depth**.', 'It is **greater in denser liquids**: sea water presses more than fresh water at the same depth.', 'At any point it acts **equally in all directions**.', 'It does not depend on the shape of the container, only on depth and density.'] },
      { box: { type: 'updated', title: 'Liquid pressure', text: 'P = h × ρ × g, where h is depth (m), ρ (rho) is density (kg/m³) and g ≈ 9.8 m/s². In 10 m of fresh water the extra pressure is about 98,000 Pa.' } },
      { ix: 'waterJets' },
      { fig: 'os-dam', h: 220, cap: 'Water pushes hardest at the bottom of a dam, so dams are built thicker at the base.' },
      { h3: 'Uses' },
      { list: ['Dams are thicker at the bottom.', 'Water tanks are placed high so taps get enough pressure.', 'Divers wear special suits; submarines have thick walls.', 'In hydraulic machines (jacks, brakes, lifts), pressure applied on a small piston is passed equally through the liquid to a large piston, giving a large force.'] },
      { fig: 'os-hydraulic', h: 220, cap: 'A hydraulic system: the same pressure on a bigger area gives a bigger force.' }, { ix: 'hydraulicSim' }
    ] },
    { id: 'u6-l8', num: '6.8', title: 'Air pressure', curriculum: ['C6.3'], blocks: [
      { think: 'When you drink through a straw, do you pull the juice up, or does something push it?' },
      { p: 'The earth is wrapped in air several hundred kilometres deep. The weight of this air presses on everything: this is **atmospheric pressure**. At sea level it is about **101,325 Pa** (about 1 kg pressing on every square centimetre). We do not feel crushed because the pressure inside our bodies pushes outward equally.' },
      { fig: 'os-air-column', h: 260, cap: 'A column of air one square metre across, reaching to the top of the atmosphere, weighs about 100,000 N.' },
      { p: 'Atmospheric pressure is measured with a **barometer**. In a mercury barometer, air pressure holds up a column of mercury about 760 mm tall at sea level. A **manometer** measures the pressure of a gas inside a container, such as a gas cylinder or your lungs.' },
      { ix: 'altitudePressure' },
      { h3: 'Pressure of sucked air' },
      { p: 'When air is sucked or pumped out of a space, the pressure inside becomes lower than outside. The higher outside air pressure then pushes things in.' },
      { list: ['**Straw:** sucking lowers the air pressure inside the straw; atmospheric pressure on the juice surface pushes the juice up.', '**Syringe and dropper:** pulling the plunger lowers the pressure inside; outside pressure pushes the liquid in.', '**Rubber sucker (hook):** pressing it squeezes air out; outside air presses it to the wall.', '**Vacuum cleaner:** a fan lowers the pressure inside, so outside air rushes in carrying dust.', '**Water pump (hand pump):** lowers the pressure in the pipe so air pressure pushes water up from the ground.'] },
      { p: 'Other uses: weather forecasts (falling pressure often means rain), aeroplane cabins kept pressurised, and pressure cookers (raised pressure lets water boil above 100 °C, so food cooks faster, which matters in Kathmandu where water boils at about 95 °C).' }
    ] }
  ],
  glossary: [
    { term: 'Reference point', def: 'The object or place compared with which motion is described.' },
    { term: 'Relative motion', def: 'Motion of an object as seen from another object that may itself be moving.' },
    { term: 'Speed', def: 'Distance moved per unit time.' },
    { term: 'Velocity', def: 'Speed in a stated direction; displacement per unit time.' },
    { term: 'Average velocity', def: 'Total displacement divided by total time; (u + v) ÷ 2 for steady change.' },
    { term: 'Acceleration', def: 'Rate of change of velocity: a = (v − u) ÷ t, in m/s².' },
    { term: 'Retardation', def: 'Negative acceleration: slowing down.' },
    { term: 'Lever', ne: 'उत्तोलक', def: 'A rigid bar that turns about a fixed point to make work easier.' },
    { term: 'Fulcrum', def: 'The fixed point about which a lever turns.' },
    { term: 'Load arm', def: 'Distance from the fulcrum to the load.' },
    { term: 'Effort arm', def: 'Distance from the fulcrum to the effort.' },
    { term: 'Mechanical advantage', also: ['MA'], def: 'Load ÷ effort.' },
    { term: 'Velocity ratio', also: ['VR'], def: 'Effort distance ÷ load distance.' },
    { term: 'Efficiency', def: 'Output work ÷ input work × 100%, or MA ÷ VR × 100%.' },
    { term: 'Pressure', ne: 'चाप', def: 'Force per unit area: P = F ÷ A, in pascals.' },
    { term: 'Pascal', def: 'The SI unit of pressure: 1 Pa = 1 N/m².' },
    { term: 'Atmospheric pressure', def: 'Pressure caused by the weight of the air; about 101,325 Pa at sea level.' },
    { term: 'Barometer', def: 'An instrument that measures atmospheric pressure.' },
    { term: 'Manometer', def: 'An instrument that measures the pressure of a gas in a container.' }
  ],
  mistakes: [
    { title: '“Average velocity is always (u + v) ÷ 2.”', text: 'That formula works only when velocity changes at a steady rate. In general use total displacement ÷ total time.' },
    { title: '“Acceleration means moving fast.”', text: 'Acceleration means velocity is changing. A car moving fast at a steady velocity has zero acceleration.' },
    { title: '“A lever with MA less than 1 is useless.”', text: 'Third-class levers trade force for speed and distance, as in tongs, brooms and your forearm.' },
    { title: '“The straw sucks up the juice.”', text: 'Sucking lowers the pressure inside the straw; atmospheric pressure pushes the juice up.' },
    { title: '“Bigger force always means bigger pressure.”', text: 'Pressure also depends on area. A bigger force on a much bigger area can give less pressure.' }
  ],
  worked: [
    { title: 'Average velocity of a journey', q: 'A bus travels 60 km in the first 1.5 h, stops for 0.5 h, then travels 90 km in 2 h in the same direction. Find the average velocity.', steps: ['Total displacement = 60 + 90 = 150 km.', 'Total time = 1.5 + 0.5 + 2 = 4 h (the stop counts).', 'Average velocity = 150 ÷ 4 = **37.5 km/h**.', 'In m/s: 37.5 ÷ 3.6 ≈ 10.4 m/s.'] },
    { title: 'Acceleration of a braking car', q: 'A car slows from 25 m/s to 5 m/s in 4 s. Find its acceleration.', steps: ['u = 25 m/s, v = 5 m/s, t = 4 s.', 'a = (v − u) ÷ t = (5 − 25) ÷ 4 = −20 ÷ 4.', 'a = **−5 m/s²**: the car is retarding at 5 m/s².'] },
    { title: 'Lever problem', q: 'A crowbar 1.5 m long lifts a 600 N stone. The fulcrum is 0.3 m from the stone. What effort is needed? Find MA and VR (ignore friction).', steps: ['Load arm = 0.3 m; effort arm = 1.5 − 0.3 = 1.2 m.', 'Load × load arm = effort × effort arm: 600 × 0.3 = E × 1.2.', 'E = 180 ÷ 1.2 = **150 N**.', 'MA = 600 ÷ 150 = 4; VR = 1.2 ÷ 0.3 = 4; efficiency = 4 ÷ 4 × 100% = 100% (ideal lever).'] },
    { title: 'Efficiency', q: 'A wheelbarrow has VR 4. A load of 800 N is lifted with an effort of 250 N. Find MA and efficiency.', steps: ['MA = load ÷ effort = 800 ÷ 250 = 3.2.', 'η = MA ÷ VR × 100% = 3.2 ÷ 4 × 100% = **80%**.', '20% of the input work is lost, mainly to friction and lifting the barrow itself.'] },
    { title: 'Pressure of a block', q: 'A block weighing 120 N rests on a face measuring 0.2 m × 0.3 m. Find the pressure.', steps: ['Area = 0.2 × 0.3 = 0.06 m².', 'P = F ÷ A = 120 ÷ 0.06.', 'P = **2000 Pa**.'] }
  ],
  practice: [
    { id: 'u6-q1', type: 'mcq', codes: ['C6.1.1'], q: 'A passenger sits still in a moving bus. Compared with the driver, the passenger is:', options: ['Moving forward', 'At rest', 'Moving backward', 'Accelerating'], answer: 1, fbOk: 'Correct. Rest and motion depend on the reference point.', fbNo: 'Not quite. Compared with the driver, the passenger’s position does not change.' },
    { id: 'u6-q2', type: 'mcq', codes: ['C6.1.1'], q: 'Two cars move towards each other at 40 km/h and 60 km/h. Their relative speed is:', options: ['20 km/h', '50 km/h', '100 km/h', '2400 km/h'], answer: 2, fbOk: 'Correct. Opposite directions: add the speeds.', fbNo: 'Not quite. For opposite directions add: 40 + 60 = 100 km/h.' },
    { id: 'u6-q3', type: 'fill', codes: ['C6.1.2'], ca: true, assess: ['C6-S1'], q: 'A cyclist covers 3600 m in 10 minutes. Average speed in m/s? (number only)', answers: ['6', '6.0'], fbOk: 'Correct. 3600 ÷ 600 s = 6 m/s.', fbNo: 'Not quite. 10 min = 600 s; 3600 ÷ 600 = 6 m/s.' },
    { id: 'u6-q4', type: 'mcq', codes: ['C6.1.2'], q: 'A car’s velocity rises steadily from 12 m/s to 28 m/s. Its average velocity is:', options: ['16 m/s', '20 m/s', '28 m/s', '40 m/s'], answer: 1, fbOk: 'Correct. (12 + 28) ÷ 2 = 20 m/s.', fbNo: 'Not quite. (u + v) ÷ 2 = (12 + 28) ÷ 2 = 20 m/s.' },
    { id: 'u6-q5', type: 'fill', codes: ['C6.1.3'], ca: true, assess: ['C6-S2'], q: 'A bus starts from rest and reaches 15 m/s in 10 s. Acceleration in m/s²? (number only)', answers: ['1.5'], fbOk: 'Correct. (15 − 0) ÷ 10 = 1.5 m/s².', fbNo: 'Not quite. a = (15 − 0) ÷ 10 = 1.5 m/s².' },
    { id: 'u6-q6', type: 'tf', codes: ['C6.1.3'], q: 'A body moving at a constant velocity has zero acceleration.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. No change in velocity means no acceleration.' },
    { id: 'u6-q7', type: 'mcq', codes: ['C6.2'], ca: true, assess: ['C6-S3'], q: 'In a wheelbarrow, which is in the middle?', options: ['Fulcrum', 'Load', 'Effort', 'None of them'], answer: 1, fbOk: 'Correct. It is a second-class lever.', fbNo: 'Not quite. The load is between the wheel (fulcrum) and the handles (effort): second class.' },
    { id: 'u6-q8', type: 'mcq', codes: ['C6.2'], q: 'Tongs are a lever of the:', options: ['First class', 'Second class', 'Third class', 'Fourth class'], answer: 2, fbOk: 'Correct. The effort is in the middle.', fbNo: 'Not quite. The effort is between the fulcrum and the load: third class.' },
    { id: 'u6-q9', type: 'fill', codes: ['C6.2'], ca: true, assess: ['C6-S4'], q: 'A machine lifts a load of 900 N with an effort of 300 N. Its VR is 4. Efficiency in percent? (number only)', answers: ['75', '75%'], fbOk: 'Correct. MA = 3; η = 3 ÷ 4 × 100 = 75%.', fbNo: 'Not quite. MA = 900 ÷ 300 = 3; η = 3 ÷ 4 × 100% = 75%.' },
    { id: 'u6-q10', type: 'short', codes: ['C6.2'], q: 'State the principle of the lever. A see-saw has a 300 N child 2 m from the fulcrum. Where must a 400 N child sit to balance?', model: 'Load × load arm = effort × effort arm.', points: ['300 × 2 = 400 × d.', 'd = 600 ÷ 400 = 1.5 m from the fulcrum, on the other side.'] },
    { id: 'u6-q11', type: 'mcq', codes: ['C6.3'], ca: true, assess: ['C6-S5'], q: 'The SI unit of pressure is:', options: ['Newton', 'Joule', 'Pascal', 'Watt'], answer: 2, fbOk: 'Correct. 1 Pa = 1 N/m².', fbNo: 'Not quite. Pressure is measured in pascals.' },
    { id: 'u6-q12', type: 'mcq', codes: ['C6.3'], q: 'School bags have wide straps to:', options: ['Increase pressure on the shoulders', 'Reduce pressure on the shoulders', 'Make the bag lighter', 'Increase the force'], answer: 1, fbOk: 'Correct. A larger area spreads the force.', fbNo: 'Not quite. Wide straps increase the area, so pressure falls.' },
    { id: 'u6-q13', type: 'mcq', codes: ['C6.3'], ca: true, assess: ['C6-S6'], q: 'A dam is built thicker at the bottom because:', options: ['Water is warmer there', 'Liquid pressure increases with depth', 'It looks stronger', 'Air pressure is greater there'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Liquid pressure is greatest at the bottom.' },
    { id: 'u6-q14', type: 'short', codes: ['C6.3'], q: 'Explain how a drinking straw works.', model: 'Sucking removes some air from the straw, so the pressure inside falls below atmospheric pressure.', points: ['Atmospheric pressure on the surface of the drink is now greater.', 'It pushes the drink up the straw into the mouth.'] }
  ],
  tasks: [],
  revision: { codes: ['C6.1.1', 'C6.1.2', 'C6.1.3', 'C6.2', 'C6.3'], groups: [
    { h: 'Motion', points: ['Rest and motion depend on the reference point.', 'Same direction: subtract speeds; opposite: add.', 'Average velocity = total displacement ÷ total time = (u + v) ÷ 2 for steady change.', 'a = (v − u) ÷ t, m/s². g ≈ 9.8 m/s². km/h ÷ 3.6 = m/s.'] },
    { h: 'Levers', points: ['Parts: fulcrum, load, effort; load arm, effort arm.', 'Class 1: F in middle (scissors). Class 2: L in middle (wheelbarrow). Class 3: E in middle (tongs).', 'L × load arm = E × effort arm.', 'MA = L ÷ E. VR = effort arm ÷ load arm. η = MA ÷ VR × 100%.'] },
    { h: 'Pressure', points: ['P = F ÷ A, pascal (N/m²).', 'Liquid: P = hρg; rises with depth and density; acts in all directions.', 'Air: 101,325 Pa at sea level; less at height. Barometer measures it.', 'Straw, syringe, sucker, vacuum cleaner use lower pressure inside.'] }] }
};
Object.assign(H.KEYS, {
  'u6-l1': ['Rest and motion depend on the reference point.', 'Same direction: relative speed = difference; opposite: sum.'],
  'u6-l2': ['Average velocity = total displacement ÷ total time.', 'For a steady change: (u + v) ÷ 2.'],
  'u6-l3': ['a = (v − u) ÷ t, measured in m/s².', 'Slowing down is negative acceleration (retardation).'],
  'u6-l4': ['A lever turns about a fulcrum; it has a load and an effort.', 'The part in the middle decides the class: F (1st), L (2nd), E (3rd).'],
  'u6-l5': ['Load × load arm = effort × effort arm.', 'MA = L ÷ E; VR = effort arm ÷ load arm; η = MA ÷ VR × 100%.'],
  'u6-l6': ['P = F ÷ A, measured in pascals.', 'Small area → high pressure; large area → low pressure.'],
  'u6-l7': ['Liquid pressure rises with depth and density and acts in all directions.', 'P = hρg.'],
  'u6-l8': ['Air pressure at sea level is about 101,325 Pa; it falls with height.', 'Straws and syringes work because outside air pressure pushes in.']
});

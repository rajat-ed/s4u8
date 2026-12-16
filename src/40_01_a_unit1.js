/* =====================================================================
   MODULE 1 Scientific Learning (curriculum C1.1–C1.2, 10 hours)
   ===================================================================== */
UNITS[0] = {
  n: 1, title: 'Scientific Learning',
  lessons: [
    { id: 'u1-l1', num: '1.1', title: 'Experimental work in science', curriculum: ['C1.1'], blocks: [
      { think: 'How would you find out whether salt dissolves faster in hot water or in cold water? Would you ask someone, or try it?' },
      { p: 'Science finds out how the world works by testing ideas. An **experiment** is a planned test, done under controlled conditions, to check an idea or to measure something. The facts, laws and theories of science all rest on experiments that other people can repeat and get the same result.' },
      { figs: ['microscope', 'bunsen-burner', 'beaker-red', 'testtube-green', 'flask-green', 'thermometer'], size: 'sm', cols: 6, names: ['Microscope', 'Bunsen burner', 'Beaker', 'Test tube', 'Conical flask', 'Thermometer'], cap: 'Common apparatus in a school laboratory. Each is made for one kind of job: magnifying, heating, holding, mixing or measuring.' },
      { h3: 'Kinds of practical work' },
      { list: ['**Observation:** looking carefully and recording, for example onion cells under a microscope.', '**Testing:** checking a sample for a property, for example testing a liquid with litmus to see if it is an acid.', '**Experiment:** changing one thing and measuring the effect, for example heating water and recording its temperature every minute.', '**Survey:** collecting information from many people or places, for example the fuel used for cooking in 30 homes.', '**Project and model building:** making a working model, such as a model of an eclipse or a cell.'] },
      { p: 'Practical work can happen in a laboratory, in a garden or field, or out in the community. What makes it scientific is the method: a clear question, careful measurement, honest recording and a conclusion that follows from the evidence.' },
      { h3: 'Examples of experiments at Grade 8' },
      { table: { caption: 'Examples of experiments in these units', head: ['Question', 'How it is tested', 'Unit'], rows: [['Which metal conducts heat fastest?', 'Heat rods of copper, aluminium and iron at one end; time when wax at the other end melts.', '7'], ['What does a seed need to germinate?', 'Set up seeds with and without water, air and warmth.', '5'], ['Is this water hard or soft?', 'Shake samples with the same amount of soap and compare the lather.', '10'], ['Where is the focus of a concave mirror?', 'Reflect sunlight onto paper and measure where the spot is smallest.', '7']] } },
      { ix: 'kindOfWork' },
      { p: 'Scientists write down exactly what they did, so another person can repeat the work. If repeating the experiment gives the same result, the result is **reliable**. If the experiment really tests what it claims to test, it is **valid**.' }
    ] },
    { id: 'u1-l2', num: '1.2', title: 'Safety in the laboratory', curriculum: ['C1.1'], blocks: [
      { think: 'A laboratory has flames, glass, sharp tools and chemicals. Which of these do you think causes most accidents?' },
      { p: 'Careless practical work can cause burns, cuts, poisoning and fires. It can also spoil the results. Following safety rules protects you, the people around you and the experiment.' },
      { h3: 'Before you start' },
      { list: ['Read the whole method first and ask the teacher about anything unclear.', 'Tie back long hair, tuck in loose clothing and wear a lab coat and safety goggles.', 'Know where the fire extinguisher, first-aid box, eyewash and exit are.', 'Never work in the laboratory without a teacher present.'] },
      { figs: ['iso-eyes', 'iso-gloves', 'iso-coat', 'iso-nofood'], size: 'sm', cols: 4, names: ['Wear eye protection', 'Wear gloves', 'Wear a lab coat', 'No eating or drinking'], cap: 'Blue circles tell you what you must do. A red circle with a line tells you what you must not do.' },
      { h3: 'While you work' },
      { list: ['Never eat, drink or taste anything in the laboratory.', 'Smell a substance by gently wafting the air towards your nose, never by sniffing the bottle.', 'Point the mouth of a test tube away from yourself and others when heating it.', 'Keep flammable liquids such as alcohol and kerosene away from flames.', 'Use the right amount of each chemical, and read the label twice.', 'Add acid to water slowly, never water to acid.', 'Keep electrical equipment away from water and switch off before unplugging.'] },
      { ix: 'labHazards' },
      { h3: 'Hazard signs' },
      { p: 'Bottles and rooms carry international warning signs. A yellow triangle means danger: learn the common ones so you know how to handle each substance.' },
      { figs: ['iso-flammable', 'iso-corrosive', 'iso-toxic', 'iso-hot', 'iso-electric', 'iso-biohazard'], size: 'sm', cols: 6, names: ['Flammable', 'Corrosive', 'Toxic', 'Hot surface', 'Electricity', 'Biological hazard'], cap: 'International warning signs (ISO 7010).' },
      { ix: 'signSort' },
      { h3: 'After the experiment' },
      { list: ['Turn off gas, water and electricity.', 'Put waste in the right bin: broken glass in a separate container, chemicals as the teacher says, never down the sink unless told.', 'Clean the bench and wash your hands with soap.', 'Report every accident, spill or breakage to the teacher at once, however small.'] },
      { box: { type: 'updated', title: 'If something goes wrong', text: 'Chemical on skin or in the eye: rinse with plenty of running water for at least 15 minutes and call the teacher. Small burn: cool under running water for 20 minutes. Fire: switch off the gas and leave it to the teacher; smother a small fire with a fire blanket or damp cloth.' } }
    ] },
    { id: 'u1-l3', num: '1.3', title: 'Steps of a scientific investigation', curriculum: ['C1.2'], blocks: [
      { think: 'Your class says plants grow taller in sunlight. How could you test this so that nobody can argue with the result?' },
      { p: 'An **investigation** is a planned search for the answer to a question. Scientists follow a set of steps, often called the **scientific method**. The steps help make sure the result comes from evidence, not from guessing.' },
      { ix: 'methodSteps' },
      { h3: 'The steps' },
      { olist: ['**Choose the topic and aim:** state clearly what you want to find out. Example: “To find out whether plants need sunlight to grow well.”', '**Background study and hypothesis:** read and observe, then write a testable prediction. Example: “If a plant gets sunlight, it will grow taller and greener than one kept in the dark.”', '**Plan the method of data collection:** decide what to change, what to measure and what to keep the same.', '**Prepare materials:** list everything you need.', '**Collect data:** measure carefully and record in a table straight away.', '**Organise the data:** put it in tables and graphs.', '**Analyse and conclude:** look for patterns, decide whether the hypothesis is supported, and say how sure you are.', '**Report:** write it up so others can check and repeat the work.'] },
      { h3: 'Variables and fair tests' },
      { p: 'A **variable** is anything that can change in an investigation. The **independent variable** is the one you change on purpose. The **dependent variable** is what you measure. **Controlled variables** are all the things you keep the same, so the test is fair.' },
      { table: { caption: 'Variables in the sunlight investigation', head: ['Variable', 'In the sunlight investigation'], rows: [['Independent (you change it)', 'Amount of light: sunlight or darkness'], ['Dependent (you measure it)', 'Height of the plant, colour of the leaves'], ['Controlled (kept the same)', 'Type of plant, size of pot, soil, water given, temperature']] } },
      { p: 'A **control** is the set-up without the change, used for comparison. A plant kept in sunlight is the control; a plant kept in a dark box is the test. Using several plants in each group reduces the effect of one unusual plant.' },
      { ix: 'variableSort' }
    ] },
    { id: 'u1-l4', num: '1.4', title: 'Investigation: do plants need sunlight?', curriculum: ['C1.2'], blocks: [
      { think: 'If you keep one bean plant in a cupboard and one on a sunny windowsill, what differences will you see after two weeks?' },
      { p: 'Here you carry out the investigation from the last lesson in a virtual garden. The model behind it follows what happens to real seedlings: without light they cannot make food by photosynthesis, so they grow tall and thin while using up their stored food, and the leaves stay pale yellow.' },
      { ix: 'plantSim' },
      { h3: 'What real seedlings show' },
      { list: ['Seedlings in the dark often grow **taller** at first than those in light, because they stretch upwards looking for light. They are thin, weak and yellow. This is called **etiolation**.', 'Seedlings in light grow shorter, sturdier stems and green leaves full of chlorophyll.', 'After their stored food is used up, plants kept in the dark stop growing and die.', 'So the best measure of “growing well” is not height alone: also record leaf colour, leaf number and stem thickness.'] },
      { box: { type: 'extension', title: 'Why the result surprises people', text: 'Many students predict the dark plant will be shorter. When the data say otherwise, a good scientist does not change the data. Instead, the hypothesis is improved: “Plants need light to make green leaves and sturdy stems and to keep growing after the seed’s food runs out.”' } }
    ] },
    { id: 'u1-l5', num: '1.5', title: 'Surveys and writing a report', curriculum: ['C1.2'], blocks: [
      { think: 'How would you find out which fuel most families in your ward use for cooking?' },
      { p: 'A **survey** collects the same information from many people, homes or places. It is used when you cannot do an experiment, for example to find out how people use water, which plants grow near the school, or how students travel to school.' },
      { h3: 'Steps of a survey' },
      { olist: ['Decide the aim and the questions. Keep each question short and clear.', 'Choose who or what to survey (the **sample**) and how many.', 'Collect answers in a tally table or a form.', 'Count and organise the data in a table, then draw a bar chart or pie chart.', 'Find the pattern and write the conclusion.', 'Write the report.'] },
      { ix: 'surveyChart' },
      { h3: 'Parts of a report' },
      { table: { caption: 'Parts of an investigation or survey report', head: ['Part', 'What it contains'], rows: [['Title', 'What the investigation is about'], ['Aim', 'The question you set out to answer'], ['Hypothesis', 'Your testable prediction (for an experiment)'], ['Materials', 'Everything used'], ['Method', 'Numbered steps, clear enough for someone to repeat'], ['Observations and results', 'Tables, graphs and drawings of what you found'], ['Analysis and conclusion', 'What the results show and whether the hypothesis was supported'], ['Precautions and limitations', 'What could have affected the result and how to improve it']] } },
      { ix: 'reportOrder' },
      { p: 'Write the method in the past tense and in your own words. Put numbers with their units (cm, °C, g). A good report lets a reader repeat your work without asking you anything.' }
    ] }
  ],
  glossary: [
    { term: 'Experiment', ne: 'प्रयोग', def: 'A planned test, done under controlled conditions, to check an idea or measure something.' },
    { term: 'Hypothesis', ne: 'परिकल्पना', def: 'A testable prediction about what will happen, based on what you already know.' },
    { term: 'Investigation', ne: 'अनुसन्धान', def: 'A planned search for the answer to a scientific question, following steps from aim to report.' },
    { term: 'Survey', ne: 'सर्वेक्षण', def: 'Collecting the same information from many people, homes or places to find a pattern.' },
    { term: 'Variable', def: 'Anything that can change in an investigation.' },
    { term: 'Independent variable', def: 'The variable you change on purpose.' },
    { term: 'Dependent variable', def: 'The variable you measure to see the effect of the change.' },
    { term: 'Controlled variable', also: ['controlled variables'], def: 'A variable kept the same so the test is fair.' },
    { term: 'Control', def: 'The set-up without the change, used for comparison.' },
    { term: 'Fair test', def: 'A test where only the independent variable changes and everything else is kept the same.' },
    { term: 'Reliable', def: 'A result is reliable if repeating the experiment gives the same result.' },
    { term: 'Sample', def: 'The group of people, places or things chosen for a survey or test.' },
    { term: 'Etiolation', def: 'Tall, thin, pale growth of a plant kept in the dark.' }
  ],
  mistakes: [
    { title: '“A hypothesis is a guess.”', text: 'A hypothesis is a testable prediction based on what you already know. It says what you expect and can be shown right or wrong by data.' },
    { title: '“Change several things at once to save time.”', text: 'If you change two things, you cannot tell which one caused the result. Change only the independent variable.' },
    { title: '“Plants in the dark are always shorter.”', text: 'Seedlings in the dark often grow taller at first, but thin and yellow. Growing well means healthy, green and sturdy, not just tall.' },
    { title: '“Smell a chemical by sniffing the bottle.”', text: 'Waft the air gently towards your nose. Some gases harm the nose and lungs.' },
    { title: '“Add water to acid.”', text: 'Always add acid slowly to water. Adding water to concentrated acid can make it boil and splash.' },
    { title: '“If the result is unexpected, the data must be wrong.”', text: 'Check your method, repeat the test, and record honestly. Unexpected results often teach the most.' }
  ],
  worked: [
    { title: 'Naming the variables', q: 'Sita wants to know whether more salt makes water boil at a higher temperature. Name the independent, dependent and controlled variables.', steps: ['The thing she changes on purpose is the **amount of salt**: this is the independent variable.', 'The thing she measures is the **boiling temperature**: the dependent variable.', 'She must keep the same: volume of water, type of pan, the burner and the thermometer: the controlled variables.', 'A control would be a pan of plain water without salt.'] },
    { title: 'Spotting an unfair test', q: 'Hari put one plant in sunlight and watered it daily, and another in a cupboard and watered it once a week. He concluded that plants need sunlight. What is wrong?', steps: ['Two things changed: light **and** water.', 'Any difference could be caused by either.', 'Fix: water both plants the same amount on the same days.', 'Better still: use several plants in each group.'] },
    { title: 'From tally to conclusion', q: 'A survey of 40 homes found: LPG 24, firewood 10, electricity 4, biogas 2. What percentage uses LPG? Write a conclusion.', steps: ['Percentage using LPG = 24 ÷ 40 × 100 = **60%**.', 'Firewood: 10 ÷ 40 × 100 = 25%.', 'Conclusion: most homes in the sample (60%) cook with LPG; a quarter still use firewood.', 'Limitation: only 40 homes from one area were surveyed, so the result may not hold for the whole district.'] }
  ],
  practice: [
    { id: 'u1-q1', type: 'mcq', codes: ['C1.1'], q: 'What is the safe way to smell a chemical?', options: ['Sniff it straight from the bottle', 'Waft the air gently towards your nose', 'Taste a tiny amount instead', 'Heat it first so it smells stronger'], answer: 1, fbOk: 'Correct. Wafting brings only a little vapour to your nose.', fbNo: 'Not quite. Waft the air gently towards your nose; never sniff directly or taste.' },
    { id: 'u1-q2', type: 'tf', codes: ['C1.1'], q: 'When heating a liquid in a test tube, point its mouth towards yourself so you can watch it.', answer: false, fbOk: 'Correct. Point it away from everyone, because hot liquid can spurt out.', fbNo: 'Not quite. Point the mouth away from yourself and others.' },
    { id: 'u1-q3', type: 'mcq', codes: ['C1.1'], q: 'A yellow triangle with a flame on a bottle means the substance is:', options: ['Toxic', 'Corrosive', 'Flammable', 'Safe to heat'], answer: 2, fbOk: 'Correct. Keep it away from flames and sparks.', fbNo: 'Not quite. The flame symbol means flammable: it catches fire easily.' },
    { id: 'u1-q4', type: 'mcq', codes: ['C1.1'], q: 'Acid splashes into your eye. What should you do first?', options: ['Rub the eye', 'Rinse with running water for at least 15 minutes', 'Cover the eye with a dry cloth', 'Wait to see if it hurts'], answer: 1, fbOk: 'Correct. Long rinsing with water removes and dilutes the acid. Then tell the teacher.', fbNo: 'Not quite. Rinse with plenty of running water for at least 15 minutes and call the teacher.' },
    { id: 'u1-q5', type: 'mcq', codes: ['C1.2'], q: 'In an investigation of how temperature affects how fast sugar dissolves, the temperature of the water is the:', options: ['Dependent variable', 'Independent variable', 'Controlled variable', 'Control'], answer: 1, fbOk: 'Correct. You change the temperature on purpose.', fbNo: 'Not quite. The temperature is what you change on purpose: the independent variable.' },
    { id: 'u1-q6', type: 'mcq', codes: ['C1.2'], ca: true, assess: ['C1-S3'], q: 'Which part of a report says what the results show and whether the hypothesis was supported?', options: ['Aim', 'Method', 'Conclusion', 'Materials'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. The conclusion explains what the results mean.' },
    { id: 'u1-q7', type: 'tf', codes: ['C1.2'], q: 'A fair test changes only one variable at a time.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. In a fair test only the independent variable changes.' },
    { id: 'u1-q8', type: 'mcq', codes: ['C1.2'], q: 'Seedlings kept in the dark for two weeks usually become:', options: ['Short, thick and dark green', 'Tall, thin and yellow', 'Exactly like seedlings in light', 'Covered in flowers'], answer: 1, fbOk: 'Correct. This is etiolation: they stretch towards light but cannot make chlorophyll.', fbNo: 'Not quite. They grow tall, thin and yellow (etiolation).' },
    { id: 'u1-q9', type: 'short', codes: ['C1.1'], ca: true, assess: ['C1-S1'], q: 'List five safety precautions to follow during practical work.', model: 'Any five, for example:', points: ['Wear safety goggles and a lab coat; tie back long hair.', 'Never eat, drink or taste in the laboratory.', 'Point test tubes away from people when heating.', 'Keep flammable liquids away from flames.', 'Read labels carefully and use the right amount.', 'Report every accident or breakage to the teacher.', 'Wash hands after the experiment.'] },
    { id: 'u1-q10', type: 'short', codes: ['C1.2'], ca: true, assess: ['C1-S2'], q: 'Write a hypothesis and name the variables for an investigation of whether plants need water to grow.', model: 'Hypothesis: “If a plant gets water, it will grow taller and greener than a plant that gets no water.”', points: ['Independent variable: amount of water.', 'Dependent variable: height and leaf colour.', 'Controlled variables: type of plant, pot, soil, light, temperature.', 'Control: a plant watered normally.'] },
    { id: 'u1-q11', type: 'mcq', codes: ['C1.2'], q: 'Why should several plants be used in each group?', options: ['To make the experiment look bigger', 'So one unusual plant does not decide the result', 'Because one plant is not allowed', 'To use up the seeds'], answer: 1, fbOk: 'Correct. More plants give a more reliable result.', fbNo: 'Not quite. Several plants reduce the effect of one unusual plant, so the result is more reliable.' }
  ],
  tasks: [],
  revision: { codes: ['C1.1', 'C1.2'], groups: [
    { h: 'Practical work', points: ['Kinds: observation, testing, experiment, survey, project and model building.', 'Results are reliable if they repeat; valid if they test what they claim.'] },
    { h: 'Safety', points: ['Goggles, lab coat, hair tied back.', 'No eating, drinking or tasting; waft to smell.', 'Test tube mouth away from people.', 'Flammables away from flames. Acid into water, never water into acid.', 'Report every accident. Rinse eyes 15 minutes; cool burns 20 minutes.'] },
    { h: 'Signs', points: ['Blue circle: must do. Red circle with line: must not.', 'Yellow triangle: warning (flammable, corrosive, toxic, hot, electric).', 'Green square: safety equipment (first aid, eyewash, shower).'] },
    { h: 'Investigation steps', points: ['Aim → hypothesis → plan → materials → collect data → organise → analyse and conclude → report.'] },
    { h: 'Variables', points: ['Independent: you change it. Dependent: you measure it. Controlled: kept the same.', 'Control: comparison set-up without the change. Fair test: change one thing only.'] },
    { h: 'Survey and report', points: ['Survey: aim, questions, sample, tally, table, chart, conclusion.', 'Report: title, aim, hypothesis, materials, method, results, conclusion, precautions.'] }] }
};
Object.assign(H.KEYS = H.KEYS || {}, {
  'u1-l1': ['Science tests ideas by experiment, observation, testing, survey and models.', 'Good practical work can be repeated by others and gives the same result.'],
  'u1-l2': ['Goggles, lab coat, hair tied back; no eating, drinking or tasting.', 'Point heated test tubes away; keep flammables from flames; report every accident.'],
  'u1-l3': ['Aim → hypothesis → plan → collect data → analyse → conclude → report.', 'Change one variable, measure another, keep the rest the same.'],
  'u1-l4': ['Plants in the dark grow tall, thin and yellow, then die.', 'Light is needed for green, sturdy, healthy growth.'],
  'u1-l5': ['A survey collects the same data from many people or places.', 'A report lets others repeat and check your work.']
});

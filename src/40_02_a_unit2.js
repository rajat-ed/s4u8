/* =====================================================================
   MODULE 2 Information and Communication Technology (C2.1–C2.6, 30 hours)
   ===================================================================== */
UNITS[1] = {
  n: 2, title: 'Information and Communication Technology',
  lessons: [
    { id: 'u2-l1', num: '2.1', title: 'ATM and photocopier', curriculum: ['C2.1'], blocks: [
      { think: 'When you take money out of an ATM, how does the machine know how much money is in your account?' },
      { p: '**Information and communication technology (ICT)** means the devices and services we use to store, process and send information: computers, phones, the internet, printers and many more. This lesson and the next two cover ICT tools used every day in Nepal.' },
      { h3: 'ATM (automated teller machine)' },
      { p: 'An **ATM** lets a bank customer withdraw cash, check the balance and get a short statement without visiting the counter. It is connected through a secure network to the bank’s computer, which checks your account before giving money.' },
      { ix: 'atmSteps' },
      { list: ['Never tell anyone your **PIN** (personal identification number), not even someone who says they are from the bank.', 'Cover the keypad with your hand when typing the PIN.', 'Take your card and cash before leaving, and keep the receipt or shred it.', 'If the machine keeps your card or gives no cash, call the bank at once using the number printed on the card.'] },
      { h3: 'Photocopier' },
      { p: 'A **photocopier** makes paper copies of a document. A bright lamp lights the page; light reflects from white areas but not from dark print. Inside, a drum is given an electric charge; where light falls, the charge leaks away. Powdered ink called **toner** sticks only to the charged (dark) parts, is rolled onto paper and then melted on by a hot **fuser**. That is why fresh copies are warm.' },
      { olist: ['Lift the lid and place the page face down, lined up with the corner mark.', 'Choose the number of copies, paper size (A4) and darker or lighter if needed.', 'Press Start. Take the original and the copies.'] }
    ] },
    { id: 'u2-l2', num: '2.2', title: 'Scanner and printer', curriculum: ['C2.1'], blocks: [
      { think: 'A photocopier copies a page onto paper. What would you use to put the same page onto a computer?' },
      { p: 'A **scanner** turns a paper document or photo into a digital image. A light bar moves under the glass, and sensors measure how much light each tiny point reflects. The result is a picture made of dots (**pixels**), saved as a file such as PDF or JPG. Phones can also scan with the camera and a scanning app.' },
      { p: 'The detail of a scan is measured in **dots per inch (dpi)**. 300 dpi is enough for documents; photos may need 600 dpi. Higher dpi gives larger files.' },
      { p: 'A **printer** does the opposite: it puts a digital file onto paper. An **inkjet printer** sprays tiny drops of liquid ink. A **laser printer** works like a photocopier, using toner and a hot fuser. Many offices use a **multifunction printer** that prints, scans and copies.' },
      { ix: 'inputOutput' },
      { table: { caption: 'Inkjet and laser printers', head: ['', 'Inkjet', 'Laser'], rows: [['Ink', 'Liquid ink in cartridges', 'Powder toner'], ['Best for', 'Colour photos, small amounts', 'Lots of text pages, fast'], ['Cost per page', 'Higher', 'Lower']] } },
      { p: 'Before printing, use **Print preview** to check the layout, and print only the pages you need. Printing both sides saves paper.' }
    ] },
    { id: 'u2-l3', num: '2.3', title: 'Router, Wi-Fi and set-top box', curriculum: ['C2.1'], blocks: [
      { think: 'Your home Wi-Fi reaches the phone in the next room but not the one at the far end of the house. Why?' },
      { p: 'A **router** connects the devices in a home or school to each other and to the internet. It receives the internet connection from the service provider (by fibre-optic cable, for example) and directs data to the right device.' },
      { p: '**Wi-Fi** sends this data by radio waves, so phones and laptops can connect without cables. Walls and distance weaken the signal. A **Wi-Fi extender** or a second access point helps cover a large building.' },
      { ix: 'homeNetwork' },
      { list: ['Change the router’s default password and use **WPA2 or WPA3** security.', 'Use a strong Wi-Fi password, and do not share it with strangers.', 'Restart the router if the connection stops; check the lights to see whether the internet line is working.'] },
      { h3: 'TV set-top box' },
      { p: 'A **set-top box** receives digital TV signals from cable, satellite or the internet and changes them into pictures and sound the TV can show. It can show a programme guide and many more channels than old analogue TV. Some boxes need a card or an account from the provider.' }
    ] },
    { id: 'u2-l4', num: '2.4', title: 'Search engines', curriculum: ['C2.2'], blocks: [
      { think: 'There are billions of web pages. How can a search engine give you useful results in less than a second?' },
      { p: 'A **search engine** is a website that finds information on the World Wide Web. Examples are Google, Bing and DuckDuckGo. It does not search the whole web when you type; it searches an **index** it has built in advance.' },
      { olist: ['**Crawling:** programs called crawlers follow links from page to page and copy what they find.', '**Indexing:** the words and pictures on each page are stored in a huge, organised index.', '**Ranking:** when you search, the engine picks the pages that best match your words and sorts them by usefulness and trust.'] },
      { ix: 'searchTips' },
      { h3: 'Searching well' },
      { list: ['Use a few key words, not a full sentence: *lever types examples*.', 'Put exact phrases in quotes: *"modern periodic law"*.', 'Add *site:* to search one website: *SEE result site:gov.np*.', 'Put a minus sign before a word to leave it out: *jaguar -car*.', 'Check who wrote the page and when. Prefer government, university and well-known science sources.', 'Read more than one source before you trust a fact.'] }
    ] },
    { id: 'u2-l5', num: '2.5', title: 'Websites, web addresses and ISPs', curriculum: ['C2.2'], blocks: [
      { think: 'What do the letters “.gov.np” at the end of a web address tell you about the website?' },
      { p: 'A **web page** is a document on the World Wide Web. A **website** is a group of linked web pages under one address, such as a school website. Pages are opened in a **web browser** such as Chrome, Firefox or Safari.' },
      { p: 'Each page has an address called a **URL** (uniform resource locator). Every part of it means something.' },
      { ix: 'urlParts' },
      { p: 'An **ISP** (internet service provider) is a company that connects homes, schools and offices to the internet for a fee. In Nepal, ISPs are licensed by the **Nepal Telecommunications Authority**. Examples include Nepal Telecom, Worldlink, Vianet, Classic Tech and Subisu; mobile companies also provide internet through 4G data.' },
      { table: { caption: 'Common domain endings', head: ['Ending', 'Usually means'], rows: [['.gov.np', 'Government of Nepal'], ['.edu.np', 'Educational institution in Nepal'], ['.org.np', 'Organisation in Nepal'], ['.com', 'Company or commercial site'], ['.np', 'Nepal (country code)']] } }
    ] },
    { id: 'u2-l6', num: '2.6', title: 'Social networking sites and blogs', curriculum: ['C2.3'], blocks: [
      { think: 'Which apps do people around you use to share photos, news or messages? What is good about them, and what can go wrong?' },
      { p: 'A **social networking site** lets people create a profile, connect with others and share messages, photos and videos. Examples are Facebook, Instagram, TikTok, X (Twitter) and YouTube. Most of them set a minimum age of 13.' },
      { p: 'Learning platforms are useful too: **Wikipedia** is a free encyclopedia written by volunteers; a **blog** is a website where a person or school posts articles in date order; and a **school website** shares notices, results and study materials.' },
      { ix: 'goodPost' },
      { h3: 'Using social media safely' },
      { list: ['Set your account to private and accept requests only from people you know in real life.', 'Think before you post: posts can be copied and stay online for years.', 'Never share your home address, school timetable, passwords or OTP codes.', 'Be kind. Do not share hurtful posts or photos of others without asking.', 'If someone bothers you, block and report them, and tell a parent or teacher.', 'Check news before sharing: is the source trustworthy? Is it recent?'] },
      { h3: 'Making a blog' },
      { olist: ['Choose a free blogging platform and create an account with a parent’s or teacher’s help.', 'Pick a clear topic, such as plants in your school garden.', 'Write short posts with headings and your own photos.', 'Give credit for any picture or text you did not make.', 'Read comments, and keep personal details out.'] }
    ] },
    { id: 'u2-l7', num: '2.7', title: 'Video calls and school websites', curriculum: ['C2.3'], blocks: [
      { p: '**Video conferencing** lets people in different places see and hear each other through the internet, using apps such as Zoom, Google Meet or Microsoft Teams. Schools use it for online classes and meetings.' },
      { list: ['Join on time with the link and code the teacher shares; do not post the link publicly.', 'Keep your microphone off unless you are speaking; use the chat or raise-hand button.', 'Sit in a quiet, well-lit place and face the camera.', 'Do not record or screenshot others without permission.'] },
      { p: 'A school website collects notices, timetables, exam results and downloadable study materials in one place. To download a file, click its link, choose where to save it, and open it from the Downloads folder.' },
      { ix: 'callEtiquette' }
    ] },
    { id: 'u2-l8', num: '2.8', title: 'Cybercrime', curriculum: ['C2.4'], blocks: [
      { think: 'A message says you have won a phone and asks for a small fee and an OTP code to claim it. What should you do?' },
      { p: '**Cybercrime** is crime that uses computers, phones or the internet. It is rising quickly in Nepal: the Nepal Police received **20,526 cybercrime complaints in fiscal year 2082/83** (mid-July 2025 to mid-July 2026), about 56 a day.' },
      { table: { caption: 'Common cybercrimes', head: ['Cybercrime', 'What it is'], rows: [['Hacking', 'Getting into someone’s account or computer without permission'], ['Phishing', 'Fake messages, emails or websites that trick people into giving passwords, OTPs or bank details'], ['Online fraud', 'Fake prizes, jobs, shops or loans that take money'], ['Cyberbullying', 'Repeatedly insulting, threatening or shaming someone online'], ['Identity theft and fake accounts', 'Pretending to be someone else online'], ['Malware', 'Harmful software such as viruses and ransomware'], ['Piracy', 'Copying software, films or music illegally']] } },
      { ix: 'scamSpotter' },
      { help: true }
    ] },
    { id: 'u2-l9', num: '2.9', title: 'Code of ethics, cyber law and internet safety', curriculum: ['C2.4'], blocks: [
      { p: 'A **computer code of ethics** is a set of rules for right behaviour when using computers and the internet. Following it keeps you and others safe and respects people’s work.' },
      { olist: ['Do not use a computer to harm other people.', 'Do not interfere with other people’s computer work or files.', 'Do not look into other people’s files, accounts or messages.', 'Do not use a computer to steal.', 'Do not use a computer to spread false information.', 'Do not copy or use software you have not paid for or been given.', 'Do not use other people’s computers or accounts without permission.', 'Do not claim other people’s work as your own; give credit.', 'Think about the effect of what you write or make on others.', 'Use computers in ways that show respect for others.'] },
      { h3: 'Cyber law in Nepal' },
      { p: '**Cyber law** is the part of the law that deals with computers, the internet and electronic transactions. Nepal’s main cyber law is the **Electronic Transactions Act, 2063 (2008)**. It recognises electronic records and digital signatures, and it makes hacking, damaging computer systems, computer fraud and publishing illegal material online crimes that can be punished with fines and prison. A newer Information Technology and Cyber Security Bill has been proposed to replace it. The **Cyber Bureau** of Nepal Police, set up in 2018, investigates cybercrime.' },
      { h3: 'Internet safety habits' },
      { ix: 'passwordMeter' },
      { list: ['Use long passphrases and a different password for each account; turn on **two-step verification**.', 'Never share an **OTP**: banks and police never ask for it.', 'Update apps and the phone system; install apps only from official stores.', 'Check web addresses for spelling tricks and look for https before entering details.', 'Log out on shared computers.'] }
    ] },
    { id: 'u2-l10', num: '2.10', title: 'Robotics', curriculum: ['C2.5'], blocks: [
      { think: 'Name a machine that does a job by itself after you press a button. Is it a robot?' },
      { p: 'A **robot** is a machine that can sense its surroundings, make decisions using a program, and act by moving or doing a task. **Robotics** is the science of designing, building and programming robots.' },
      { table: { caption: 'Parts of a robot', head: ['Part', 'Job', 'Example'], rows: [['Sensors', 'Collect information', 'Camera, ultrasonic distance sensor, touch switch'], ['Controller', 'Runs the program and decides', 'A microcontroller such as Arduino'], ['Actuators', 'Move or act', 'Motors, wheels, grippers, speakers'], ['Power supply', 'Gives energy', 'Battery, solar panel']] } },
      { ix: 'robotGrid' }, { ix: 'robotArm3D' },
      { list: ['Factories: welding, painting and packing cars and electronics.', 'Medicine: surgical robots help doctors make very precise cuts.', 'Homes: robot vacuum cleaners.', 'Exploration: rovers on Mars; robots that inspect pipes and disaster sites.', 'Agriculture: drones that spray crops and monitor fields.'] },
      { p: 'Robots do dangerous, dirty or repetitive work and do not tire. But they are expensive, need power and maintenance, and can replace some jobs, so people need new skills to build and look after them.' }
    ] },
    { id: 'u2-l11', num: '2.11', title: 'Virtual reality', curriculum: ['C2.5'], blocks: [
      { p: '**Virtual reality (VR)** is a computer-made 3D world that a person can look around and move in, usually through a **headset** that shows a separate picture to each eye and tracks head movement. Hand controllers let you touch and pick up virtual objects.' },
      { p: '**Augmented reality (AR)** is different: it adds computer images on top of the real world seen through a phone camera or glasses, for example a 3D model of a heart floating on your desk.' },
      { ix: 'vrOrAr' },
      { list: ['Education: virtual field trips to Sagarmatha or inside a cell.', 'Training: pilots, surgeons and drivers practise safely.', 'Health: therapy and rehabilitation exercises.', 'Architecture and tourism: walk through a building before it is built.', 'Games and entertainment.'] },
      { p: 'Long use can cause eye strain, dizziness or nausea. Take breaks, play in a clear space, and follow age limits set by the headset makers.' }
    ] },
    { id: 'u2-l12', num: '2.12', title: 'Artificial intelligence', curriculum: ['C2.6'], blocks: [
      { think: 'When a phone unlocks by seeing your face, how does it recognise you?' },
      { p: '**Artificial intelligence (AI)** is the ability of computers to do tasks that normally need human intelligence: recognising speech and faces, translating languages, answering questions, recommending videos and driving cars. Most modern AI uses **machine learning**: instead of being given every rule, the computer learns patterns from many examples.' },
      { ix: 'trainAI' },
      { h3: 'Uses of AI' },
      { list: ['Voice assistants and translation (including Nepali speech and text).', 'Medicine: spotting disease in X-rays and eye scans.', 'Farming: identifying crop disease from a leaf photo.', 'Weather and flood forecasting.', 'Chatbots and tools that write and explain text, such as ChatGPT, Gemini and Claude.'] },
      { h3: 'Positive and negative sides' },
      { table: { caption: 'Benefits and risks of AI', head: ['Benefits', 'Risks'], rows: [['Fast, works all day', 'Can make confident mistakes'], ['Helps doctors, farmers, teachers', 'Can copy unfair bias from its training data'], ['Makes services available in local languages', 'Can be used for fake photos, voices and videos (deepfakes)'], ['Takes over boring, repetitive tasks', 'Can replace some jobs; raises privacy concerns']] } },
      { p: 'Use AI as a helper, not a replacement for your own thinking. Check its answers against reliable sources, and say when you have used it in schoolwork.' }
    ] },
    { id: 'u2-l13', num: '2.13', title: 'Cloud computing', curriculum: ['C2.6'], blocks: [
      { p: '**Cloud computing** means using storage, software and computing power that run on large computers (servers) in data centres, reached over the internet, instead of on your own device. You pay for, or get free, only what you use.' },
      { list: ['**Storage:** Google Drive, OneDrive and iCloud keep files you can open from any device.', '**Software:** Google Docs and online office apps run in the browser.', '**Platforms:** schools and businesses run websites and apps on cloud servers.'] },
      { ix: 'cloudSort' },
      { table: { caption: 'Advantages and disadvantages of cloud computing', head: ['Advantages', 'Disadvantages'], rows: [['Files available anywhere', 'Needs an internet connection'], ['Easy sharing and working together', 'Data is held by another company: privacy and security risks'], ['Automatic backup if a phone is lost', 'Free space is limited; more costs money'], ['No need for expensive computers', 'If the service goes down, you cannot reach your files']] } }
    ] }
  ],
  glossary: [
    { term: 'ICT', def: 'Information and communication technology: devices and services that store, process and send information.' },
    { term: 'ATM', def: 'Automated teller machine: a bank machine for withdrawing cash and checking balances.' },
    { term: 'PIN', def: 'Personal identification number: a secret code that proves you own a card or account.' },
    { term: 'Toner', def: 'Powdered ink used in photocopiers and laser printers.' },
    { term: 'Pixel', also: ['pixels'], def: 'One tiny dot of a digital image.' },
    { term: 'Router', def: 'A device that connects local devices to each other and to the internet.' },
    { term: 'Wi-Fi', def: 'Wireless networking that sends data by radio waves.' },
    { term: 'Set-top box', def: 'A device that turns digital TV signals into pictures and sound for a TV.' },
    { term: 'Search engine', def: 'A website that searches an index of web pages to answer queries.' },
    { term: 'URL', def: 'Uniform resource locator: the address of a web page.' },
    { term: 'ISP', def: 'Internet service provider: a company that connects customers to the internet.' },
    { term: 'Blog', def: 'A website of posts written in date order by a person or group.' },
    { term: 'Cybercrime', def: 'Crime that uses computers, phones or the internet.' },
    { term: 'Phishing', def: 'Tricking people into giving passwords or bank details through fake messages or websites.' },
    { term: 'OTP', def: 'One-time password: a short code sent to your phone to confirm a login or payment. Never share it.' },
    { term: 'Cyber law', def: 'Law dealing with computers, the internet and electronic transactions.' },
    { term: 'Robot', def: 'A machine that senses, decides by a program and acts.' },
    { term: 'Virtual reality', also: ['VR'], def: 'A computer-made 3D world you can look around and move in, usually through a headset.' },
    { term: 'Artificial intelligence', also: ['AI'], def: 'Computers doing tasks that normally need human intelligence.' },
    { term: 'Machine learning', def: 'A way of making AI where the computer learns patterns from examples.' },
    { term: 'Cloud computing', def: 'Using storage and software on internet servers instead of your own device.' }
  ],
  mistakes: [
    { title: '“The internet and the World Wide Web are the same.”', text: 'The internet is the worldwide network of connected computers. The web is one service on it: linked pages opened in a browser. Email and video calls also use the internet.' },
    { title: '“A search engine searches the whole web live.”', text: 'It searches its own index, built in advance by crawling pages.' },
    { title: '“Wi-Fi is the internet.”', text: 'Wi-Fi only links your device to the router. The router reaches the internet through the ISP’s line.' },
    { title: '“Bank staff may ask for my OTP to fix a problem.”', text: 'No real bank, police officer or company asks for your OTP or PIN. Anyone who does is a scammer.' },
    { title: '“AI is always right.”', text: 'AI can give confident but wrong answers and can repeat bias. Check important facts.' },
    { title: '“VR and AR are the same.”', text: 'VR replaces what you see with a virtual world; AR adds images on top of the real world.' }
  ],
  worked: [
    { title: 'Reading a URL', q: 'Explain each part of https://www.moecdc.gov.np/en', steps: ['**https://** is the protocol; the s means the connection is encrypted.', '**www.moecdc** is the host and name of the website (Curriculum Development Centre).', '**.gov.np** is the domain ending: a Government of Nepal site.', '**/en** is the path: here, the English pages of the site.'] },
    { title: 'Is this message a scam?', q: '“Dear customer, your account will be blocked today. Click bit.ly/xyz and enter your PIN and OTP.” Decide and explain.', steps: ['It creates **urgency** (“today”), a common trick.', 'It asks for a **PIN and OTP**, which banks never ask for.', 'It uses a **short link** that hides the real address.', 'Conclusion: phishing. Do not click; report it to the bank and the Cyber Bureau.'] },
    { title: 'Robot path', q: 'A robot starts at the bottom-left square of a 5 × 5 grid facing up. It must reach the top-right square. Write a short program using Forward, Left and Right.', steps: ['Forward × 4 takes it to the top-left square.', 'Right turns it to face right.', 'Forward × 4 reaches the top-right square.', 'Program: Forward, Forward, Forward, Forward, Right, Forward, Forward, Forward, Forward.'] }
  ],
  practice: [
    { id: 'u2-q1', type: 'mcq', codes: ['C2.1'], q: 'Which device changes a paper photo into a digital file?', options: ['Printer', 'Scanner', 'Router', 'Set-top box'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. A scanner makes a digital image of paper.' },
    { id: 'u2-q2', type: 'mcq', codes: ['C2.1'], q: 'Powdered ink that is melted onto paper in a laser printer is called:', options: ['Pixel', 'Toner', 'Cartridge ink', 'Fuser'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It is toner; the fuser is the hot roller that melts it on.' },
    { id: 'u2-q3', type: 'tf', codes: ['C2.1'], q: 'A router connects your home devices to each other and to the internet.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. That is exactly the router’s job.' },
    { id: 'u2-q4', type: 'mcq', codes: ['C2.2'], q: 'What does “.gov.np” in a web address show?', options: ['A company in Nepal', 'A Government of Nepal website', 'A school blog', 'A social networking site'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. .gov.np is used by the Government of Nepal.' },
    { id: 'u2-q5', type: 'mcq', codes: ['C2.2'], ca: true, assess: ['C2-S2'], q: 'An ISP is:', options: ['A search engine', 'A company that connects customers to the internet', 'A type of virus', 'A web browser'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. An internet service provider connects homes and offices to the internet.' },
    { id: 'u2-q6', type: 'mcq', codes: ['C2.4'], q: 'A fake email that looks like it is from your bank and asks for your password is an example of:', options: ['Piracy', 'Phishing', 'Cloud computing', 'Hacking a router'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Fake messages that steal details are phishing.' },
    { id: 'u2-q7', type: 'mcq', codes: ['C2.4'], q: 'Nepal’s main cyber law is the:', options: ['Electronic Transactions Act, 2063', 'Consumer Protection Act, 2075', 'Environment Act, 2076', 'Telecommunications Act, 2053 only'], answer: 0, fbOk: 'Correct.', fbNo: 'Not quite. The Electronic Transactions Act, 2063 (2008) is the main cyber law.' },
    { id: 'u2-q8', type: 'tf', codes: ['C2.4'], q: 'It is fine to share your OTP with someone who calls from your bank.', answer: false, fbOk: 'Correct. Banks never ask for it.', fbNo: 'Not quite. Never share an OTP; real banks never ask for it.' },
    { id: 'u2-q9', type: 'mcq', codes: ['C2.5'], ca: true, assess: ['C2-S5'], q: 'Which part of a robot detects the distance to a wall?', options: ['Actuator', 'Sensor', 'Battery', 'Wheel'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Sensors collect information about the surroundings.' },
    { id: 'u2-q10', type: 'mcq', codes: ['C2.5'], q: 'Seeing a 3D dinosaur standing on your real desk through a phone camera is:', options: ['Virtual reality', 'Augmented reality', 'Cloud computing', 'Robotics'], answer: 1, fbOk: 'Correct. AR adds virtual images to the real world.', fbNo: 'Not quite. That is augmented reality.' },
    { id: 'u2-q11', type: 'mcq', codes: ['C2.6'], q: 'Machine learning means a computer:', options: ['Is given every rule by a programmer', 'Learns patterns from many examples', 'Works without electricity', 'Can never make mistakes'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It learns patterns from examples.' },
    { id: 'u2-q12', type: 'short', codes: ['C2.6'], ca: true, assess: ['C2-S6'], q: 'Give two benefits and two risks of artificial intelligence.', model: 'Benefits and risks, for example:', points: ['Benefit: helps doctors find disease in scans.', 'Benefit: translates and answers questions quickly, in local languages.', 'Risk: gives wrong answers confidently; copies bias.', 'Risk: deepfakes, privacy problems and job losses.'] },
    { id: 'u2-q13', type: 'short', codes: ['C2.6'], q: 'State two advantages and two disadvantages of storing your files in the cloud.', model: 'For example:', points: ['Advantage: open files from any device; automatic backup.', 'Advantage: easy sharing and working together.', 'Disadvantage: needs internet.', 'Disadvantage: privacy and security risks; limited free space.'] },
    { id: 'u2-q14', type: 'short', codes: ['C2.4'], ca: true, assess: ['C2-S4'], q: 'Write four rules of the computer code of ethics.', model: 'Any four:', points: ['Do not use a computer to harm others.', 'Do not look into others’ files or accounts.', 'Do not use pirated software.', 'Do not claim others’ work as your own; give credit.', 'Do not spread false information.'] }
  ],
  tasks: [],
  revision: { codes: ['C2.1', 'C2.2', 'C2.3', 'C2.4', 'C2.5', 'C2.6'], groups: [
    { h: 'ICT tools', points: ['ATM: cash and balance; keep PIN secret.', 'Photocopier and laser printer: charged drum + toner + hot fuser.', 'Scanner: paper → digital image (dpi). Inkjet sprays liquid ink.', 'Router: connects devices and the internet; Wi-Fi uses radio waves.', 'Set-top box: digital TV signals → TV.'] },
    { h: 'The web', points: ['Search engine: crawl → index → rank.', 'URL: protocol + domain + path. .gov.np = government.', 'ISP connects you to the internet; licensed by the Nepal Telecommunications Authority.'] },
    { h: 'Social media and blogs', points: ['Private account, think before posting, no personal details, be kind, block and report.'] },
    { h: 'Cyber safety', points: ['Cybercrimes: hacking, phishing, fraud, cyberbullying, fake accounts, malware, piracy.', 'Electronic Transactions Act, 2063 (2008). Cyber Bureau, Nepal Police.', 'Never share PIN or OTP; strong different passwords; two-step verification.'] },
    { h: 'New technologies', points: ['Robot: sensors + controller + actuators + power.', 'VR replaces the world; AR adds to it.', 'AI learns from examples; check its answers.', 'Cloud: storage and software on internet servers.'] }] }
};
Object.assign(H.KEYS, {
  'u2-l1': ['An ATM checks your account through the bank network before giving cash; keep the PIN secret.', 'A photocopier uses light, a charged drum, toner and heat.'],
  'u2-l2': ['A scanner turns paper into a digital image; a printer turns a file into paper.', 'Inkjet sprays ink; laser uses toner.'],
  'u2-l3': ['A router links devices to each other and to the internet.', 'Wi-Fi uses radio waves; a set-top box decodes digital TV.'],
  'u2-l4': ['Search engines crawl, index and rank pages.', 'Use key words, quotes and site: to search well; check the source.'],
  'u2-l5': ['A URL has a protocol, a domain and a path.', 'An ISP connects you to the internet for a fee.'],
  'u2-l6': ['Social networks connect people; blogs and wikis share knowledge.', 'Keep accounts private, think before posting and report harassment.'],
  'u2-l7': ['Video calls connect classes over the internet: mute, use chat, respect privacy.', 'School websites hold notices and downloads.'],
  'u2-l8': ['Cybercrime uses computers or the internet: hacking, phishing, fraud, bullying.', 'Nepal Police received 20,526 complaints in FY 2082/83.'],
  'u2-l9': ['The code of ethics: do not harm, snoop, steal or copy.', 'Electronic Transactions Act, 2063 is Nepal’s cyber law.'],
  'u2-l10': ['A robot senses, decides and acts.', 'Sensors, controller, actuators and power supply.'],
  'u2-l11': ['VR replaces your surroundings with a 3D world; AR adds images to the real world.'],
  'u2-l12': ['AI does tasks that need intelligence, mostly by learning from examples.', 'It helps, but can be wrong or biased.'],
  'u2-l13': ['Cloud computing uses internet servers for storage and software.', 'Anywhere access and backup, but needs internet and raises privacy concerns.']
});

/* =====================================================================
   MODULE 2 interactives
   ===================================================================== */
IX.atmSteps = {
  title: 'What happens inside an ATM', code: ['C2.1'], activity: ['C2-A1'], goal: 'Follow a cash withdrawal from card to cash.',
  notice: 'The ATM never decides alone: the bank’s computer checks the PIN and the balance through a secure network.',
  alt: '<ol><li>Insert the card; the chip is read.</li><li>Enter the PIN, covering the keypad.</li><li>Choose withdrawal and amount.</li><li>The request goes to the bank computer over a secure network.</li><li>The bank checks PIN and balance and approves.</li><li>The machine counts out cash and returns the card.</li><li>Take card, cash and receipt.</li></ol>',
  init(body) {
    const box = (x, t, on) => `<g><rect x="${x}" y="40" width="120" height="70" rx="10" fill="${on ? 'var(--pri)' : 'var(--surf2)'}"/><text x="${x + 60}" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="${on ? 'var(--pri-ink)' : 'var(--ink)'}">${t}</text></g>`;
    const hl = [[0], [0], [0], [0, 1, 2], [2], [0], [0]];
    H.stepIx(body, [
      { title: '1. Insert the card', text: 'The ATM reads the **chip** or magnetic strip, which holds the account number (not the PIN).' },
      { title: '2. Enter the PIN', text: 'Cover the keypad. The PIN is scrambled (encrypted) before it leaves the machine.' },
      { title: '3. Choose the amount', text: 'Select withdrawal and the amount, for example Rs 5,000.' },
      { title: '4. Request travels to the bank', text: 'The request passes through a secure network to the bank’s computer.' },
      { title: '5. Bank checks and approves', text: 'The bank checks the PIN and the balance, then subtracts the amount from the account.' },
      { title: '6. Cash is counted', text: 'Sensors count the notes and check none are stuck together.' },
      { title: '7. Take card, cash and receipt', text: 'Leave only when you have everything. If no cash comes out, call the bank.' }],
      { vis: i => `<svg viewBox="0 0 440 150" role="img" aria-label="ATM, network and bank computer">${box(10, 'ATM', hl[i].includes(0))}${box(160, 'Network', hl[i].includes(1))}${box(310, 'Bank', hl[i].includes(2))}<path d="M130 75h30M280 75h30" stroke="var(--mut)" stroke-width="3"/></svg>` });
  }
};
IX.inputOutput = {
  title: 'Input or output?', code: ['C2.1'], goal: 'Sort each device by whether it puts information into a computer, takes it out, or both.',
  notice: 'A scanner is an input device and a printer is an output device; a multifunction printer is both.',
  alt: '<ul><li>Input: scanner, keyboard, webcam, microphone.</li><li>Output: printer, monitor, speaker, projector.</li><li>Both: touchscreen, multifunction printer.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'in', label: 'Input' }, { id: 'out', label: 'Output' }, { id: 'both', label: 'Both' }], items: [
    { id: 'a', text: 'Scanner', bin: 'in' }, { id: 'b', text: 'Keyboard', bin: 'in' }, { id: 'c', text: 'Webcam', bin: 'in' }, { id: 'd', text: 'Printer', bin: 'out' }, { id: 'e', text: 'Projector', bin: 'out' }, { id: 'f', text: 'Speaker', bin: 'out' }, { id: 'g', text: 'Touchscreen', bin: 'both' }, { id: 'h', text: 'Multifunction printer (print, scan, copy)', bin: 'both' }] }); }
};
IX.homeNetwork = {
  title: 'How a home network reaches the internet', code: ['C2.1'], goal: 'Follow a video request from your phone to a server and back.',
  notice: 'Wi-Fi is only the last few metres; the ISP’s cable carries the data to the rest of the internet.',
  alt: '<p>Phone → Wi-Fi radio waves → router → fibre cable → ISP → internet → video server, and the video returns the same way.</p>',
  init(body) {
    const N = [['Phone', 30], ['Router', 150], ['ISP', 270], ['Server', 390]];
    const vis = i => `<svg viewBox="0 0 460 150" role="img" aria-label="Phone, router, ISP and server in a line">${N.map((n, k) => `<rect x="${n[1] - 10}" y="45" width="80" height="56" rx="10" fill="${k === i || (i === 4 && k === 0) ? 'var(--acc)' : 'var(--surf2)'}"/><text x="${n[1] + 30}" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="${k === i ? '#fff' : 'var(--ink)'}">${n[0]}</text>`).join('')}<path d="M100 73h40" stroke="#1e88e5" stroke-width="3" stroke-dasharray="4 4"/><path d="M220 73h40M340 73h40" stroke="var(--mut)" stroke-width="4"/><text x="120" y="125" text-anchor="middle" font-size="12" fill="var(--mut)">Wi-Fi</text><text x="240" y="125" text-anchor="middle" font-size="12" fill="var(--mut)">fibre</text><text x="360" y="125" text-anchor="middle" font-size="12" fill="var(--mut)">internet</text></svg>`;
    H.stepIx(body, [
      { title: 'Phone sends a request', text: 'You tap a video. The phone sends the request by **radio waves** (Wi-Fi).' },
      { title: 'Router directs it', text: 'The router receives it and sends it out along the internet line.' },
      { title: 'ISP connects to the internet', text: 'The ISP passes the request through its network to the wider internet.' },
      { title: 'Server answers', text: 'The video server sends the video back in small packets.' },
      { title: 'Video arrives', text: 'Packets return the same way, and the router sends them to your phone.' }], { vis });
  }
};
IX.searchTips = {
  title: 'Choose the better search', code: ['C2.2'], activity: ['C2-A2'], goal: 'Pick the search that will give the most useful results.',
  notice: 'Short key words, quotes for exact phrases and site: for trusted sites give better results.',
  alt: '<ul><li>Best: “modern periodic law”.</li><li>Best: SEE results site:gov.np.</li><li>Best: lever class 2 examples.</li><li>Trust a government or science organisation page over an anonymous post.</li></ul>',
  init(body) { H.checkIx(body, [
    { q: 'You need the exact definition of modern periodic law.', options: ['what is that law about the table of elements', '"modern periodic law"', 'periodic'], answer: 1, why: 'Quotes find the exact phrase.' },
    { q: 'You want SEE results from an official source.', options: ['SEE results site:gov.np', 'results', 'SEE results blog'], answer: 0, why: 'site:gov.np limits the search to government sites.' },
    { q: 'You want examples of second-class levers.', options: ['please tell me some examples of second class lever for my homework', 'lever class 2 examples', 'lever'], answer: 1, why: 'A few key words work better than a long sentence.' },
    { q: 'Which result is most trustworthy for tiger numbers in Nepal?', options: ['An anonymous social media post', 'The Department of National Parks and Wildlife Conservation website', 'A comment under a video'], answer: 1, why: 'Official and expert sources are more reliable.' }]); }
};
IX.urlParts = {
  title: 'Parts of a web address', code: ['C2.2'], goal: 'Tap each part of the address to see what it means.',
  notice: 'The domain ending tells you who runs the site; https means the connection is encrypted.',
  alt: '<p>https:// is the protocol (secure); www is the host; moecdc is the site name; .gov.np is the domain ending for the Government of Nepal; /en is the path, here to the English pages.</p>',
  init(body) {
    const P = [['https://', 'Protocol', 'The rules for sending the page. The **s** means secure: data is encrypted.'], ['www.', 'Host', 'The web server of the site.'], ['moecdc', 'Site name', 'The name the organisation registered (here, Curriculum Development Centre).'], ['.gov.np', 'Domain ending', '.gov means government and .np means Nepal.'], ['/en', 'Path', 'The folder or page on that site; here, the English pages.']];
    body.innerHTML = `<p class="url" style="font:600 clamp(1rem,3.6vw,1.4rem)/1.6 ui-monospace,monospace;overflow-wrap:anywhere">${P.map((p, i) => `<button type="button" class="card" data-u="${i}" style="font:inherit;padding:2px 6px;min-height:44px">${p[0]}</button>`).join('')}</p><div class="info" aria-live="polite">Tap a part of the address.</div>`;
    body.addEventListener('click', e => { const b = e.target.closest('[data-u]'); if (!b) return; H.$$('[data-u]', body).forEach(x => x.setAttribute('aria-pressed', String(x === b))); const p = P[+b.dataset.u]; H.$('.info', body).innerHTML = `<h4>${p[1]}</h4><p style="margin:0">${H.fmt(p[2])}</p>`; });
  }
};
IX.goodPost = {
  title: 'Safe to post?', code: ['C2.3'], activity: ['C2-A3'], goal: 'Decide whether each post is safe to share publicly.',
  notice: 'Anything that shows where you are, when you are away, or your passwords should stay private.',
  alt: '<ul><li>Safe: a photo of your science model; a link to a Wikipedia article; congratulations to the school team.</li><li>Not safe: your home address; a photo of your school ID card; “Our family is away all week”; a friend’s photo without asking; your exam roll number with your date of birth.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'ok', label: 'Safe to post' }, { id: 'no', label: 'Keep private' }], items: [
    { id: 'a', text: 'A photo of your science fair model', bin: 'ok' }, { id: 'b', text: 'A link to a useful Wikipedia article', bin: 'ok' }, { id: 'c', text: '“Well done to our school volleyball team!”', bin: 'ok' },
    { id: 'd', text: 'Your home address and phone number', bin: 'no' }, { id: 'e', text: 'A photo of your school ID card', bin: 'no', why: 'It shows your name, school and photo together.' }, { id: 'f', text: '“Our family is away in the village all week”', bin: 'no', why: 'It tells strangers your house is empty.' }, { id: 'g', text: 'A friend’s embarrassing photo, without asking', bin: 'no' }] }); }
};
IX.callEtiquette = {
  title: 'Online class check', code: ['C2.3'], assess: ['C2-S3'], goal: 'Choose the best action in each video-class situation.',
  notice: 'Good online manners keep classes clear and protect everyone’s privacy.',
  alt: '<ul><li>Noise at home: mute the microphone.</li><li>Question: use raise hand or chat.</li><li>Meeting link: share only with classmates.</li><li>Recording: ask permission first.</li></ul>',
  init(body) { H.checkIx(body, [
    { q: 'There is noise at home while the teacher speaks.', options: ['Turn the volume up', 'Mute your microphone', 'Leave the call'], answer: 1 },
    { q: 'You have a question during the lesson.', options: ['Shout it out', 'Use the raise-hand button or chat', 'Message a friend instead'], answer: 1 },
    { q: 'Someone asks you to post the class link on a public page.', options: ['Post it', 'Do not share it publicly', 'Share it with the password too'], answer: 1, why: 'Strangers could join and disturb the class.' },
    { q: 'You want to record the class.', options: ['Record secretly', 'Ask the teacher’s permission first', 'Screenshot classmates’ faces and post them'], answer: 1 }]); }
};
IX.scamSpotter = {
  title: 'Scam or genuine?', code: ['C2.4'], activity: ['C2-A4'], goal: 'Sort each message. Look for urgency, prizes, short links and requests for PIN or OTP.',
  notice: 'Every scam here asks you to act fast or to give a secret code. Real banks and police never ask for an OTP.',
  alt: '<ul><li>Scam: prize needing a fee; account “blocked” link asking for PIN; job offer asking for money; a friend’s hacked account asking for a loan code.</li><li>Genuine: school notice on the school website; an OTP you requested yourself to log in.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'scam', label: 'Scam' }, { id: 'ok', label: 'Genuine' }], items: [
    { id: 'a', text: '“You won an iPhone! Pay Rs 500 delivery fee and send the OTP.”', bin: 'scam' },
    { id: 'b', text: '“Your bank account will be blocked today. Enter your PIN at bit.ly/b4nk.”', bin: 'scam' },
    { id: 'c', text: '“Work from home, earn Rs 50,000 a month. Pay Rs 2,000 to register.”', bin: 'scam' },
    { id: 'd', text: 'A friend messages: “Send me the code you just got, quickly!”', bin: 'scam', why: 'The friend’s account may be hacked; the code lets the scammer into yours.' },
    { id: 'e', text: 'The school website posts the exam timetable.', bin: 'ok' },
    { id: 'f', text: 'An OTP arrives seconds after you yourself log in to your account.', bin: 'ok', why: 'Use it yourself; still never share it.' }] }); }
};
IX.passwordMeter = {
  title: 'How strong is a password?', code: ['C2.4'], goal: 'Type an example password (not a real one) and see roughly how long a computer would take to guess it.',
  notice: 'Length matters most: a long phrase of ordinary words beats a short jumble.',
  alt: '<p>A guessing program trying ten billion passwords a second cracks 6 lowercase letters instantly, 8 mixed characters in hours, but a 20-letter passphrase would take longer than the age of the universe. Common words and patterns like 123456 or password are guessed first.</p>',
  init(body) {
    body.innerHTML = `<label class="cf" for="pwx">Example password (nothing is saved or sent)</label><input id="pwx" type="text" autocomplete="off" spellcheck="false" style="width:100%;min-height:44px;border:1px solid var(--line);border-radius:10px;padding:6px 10px" placeholder="for example: mango river kite 42"><div class="calc-out" aria-live="polite"></div>`;
    const common = ['password', '123456', 'qwerty', 'nepal', 'admin', 'iloveyou', 'abc123', '111111'];
    const run = () => { const v = H.$('#pwx', body).value; let pool = 0; if (/[a-z]/.test(v)) pool += 26; if (/[A-Z]/.test(v)) pool += 26; if (/\d/.test(v)) pool += 10; if (/[^a-zA-Z0-9]/.test(v)) pool += 33;
      let bits = v.length ? v.length * Math.log2(pool || 1) : 0; if (common.some(c => v.toLowerCase().includes(c))) bits = Math.min(bits, 12);
      const sec = Math.pow(2, bits) / 1e10; const t = sec < 1 ? 'less than a second' : sec < 3600 ? Math.round(sec / 60) + ' minutes' : sec < 86400 * 365 ? Math.round(sec / 86400) + ' days' : sec < 1e9 * 3.15e7 ? Math.round(sec / 3.15e7).toLocaleString('en-IN') + ' years' : 'longer than the age of the universe';
      const lvl = bits < 40 ? ['Weak', 'var(--bad)'] : bits < 70 ? ['Medium', 'var(--warn)'] : ['Strong', 'var(--ok)'];
      H.$('.calc-out', body).innerHTML = v ? `<p><b style="color:${lvl[1]}">${lvl[0]}</b> · ${v.length} characters</p><p>Rough time to guess at ten billion tries a second: <b>${t}</b>.</p>${common.some(c => v.toLowerCase().includes(c)) ? '<p>It contains a very common word or pattern, which guessing programs try first.</p>' : ''}` : '<p class="mut">Type to test.</p>'; };
    H.$('#pwx', body).addEventListener('input', run); run();
  }
};
IX.robotGrid = {
  title: 'Program a robot', code: ['C2.5'], activity: ['C2-A5'], goal: 'Write a program that moves the robot to the star without hitting the rocks.',
  notice: 'A robot follows instructions exactly, in order. One wrong turn sends it the wrong way.',
  alt: '<p>A 6 × 6 grid. The robot starts at the bottom left facing up; rocks block some squares. One solution: Forward 2, Right, Forward 3, Left, Forward 3, Right, Forward 2.</p>',
  init(body) {
    const N = 6, rocks = ['1,3', '2,1', '3,4', '4,2', '0,5'], goal = [5, 5];
    let prog = [], pos, dir, crashed, timer = 0;
    const reset = () => { pos = [0, 0]; dir = 0; crashed = false; };
    const D = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const draw = (msg) => {
      const c = 56, y = r => (N - 1 - r) * c;
      H.$('.rg', body).innerHTML = `<svg viewBox="0 0 ${N * c} ${N * c}" role="img" aria-label="Robot at column ${pos[0] + 1}, row ${pos[1] + 1}">${Array.from({ length: N * N }, (_, k) => { const x = k % N, r = Math.floor(k / N); return `<rect x="${x * c}" y="${y(r)}" width="${c}" height="${c}" fill="${(x + r) % 2 ? 'var(--surf)' : 'var(--surf2)'}"/>${rocks.includes(x + ',' + r) ? `<circle cx="${x * c + 28}" cy="${y(r) + 28}" r="20" fill="#795548"/>` : ''}`; }).join('')}
        <text x="${goal[0] * c + 28}" y="${y(goal[1]) + 38}" text-anchor="middle" font-size="30" fill="#f9a825">★</text>
        <g transform="translate(${pos[0] * c + 28} ${y(pos[1]) + 28}) rotate(${dir * 90})"><rect x="-17" y="-17" width="34" height="34" rx="8" fill="${crashed ? 'var(--bad)' : 'var(--pri)'}"/><path d="M0 -14l9 12h-18z" fill="#fff"/></g></svg>`;
      H.$('.prog', body).textContent = prog.length ? prog.join(' → ') : 'No commands yet.';
      if (msg !== undefined) H.$('.out', body).innerHTML = msg;
    };
    body.innerHTML = `<div class="simrow"><div class="rg"></div><div><div class="ctl"><button class="btn" data-c="Forward">Forward</button><button class="btn" data-c="Left">Turn left</button><button class="btn" data-c="Right">Turn right</button></div><p class="prog readout" aria-live="polite"></p><div class="ctl"><button class="btn pri" data-r="run">Run</button><button class="btn" data-r="undo">Undo</button><button class="btn" data-r="clear">Clear</button></div><div class="out" aria-live="polite"></div></div></div>`;
    const run = () => { clearInterval(timer); reset(); let i = 0; draw(''); timer = setInterval(() => {
      if (i >= prog.length) { clearInterval(timer); draw(pos[0] === goal[0] && pos[1] === goal[1] ? `<div class="fb ok">Correct. The robot reached the star in ${prog.length} commands.</div>` : '<div class="fb no">Not quite. The program ended before the star. Add or change commands.</div>'); return; }
      const c = prog[i++]; if (c === 'Left') dir = (dir + 3) % 4; else if (c === 'Right') dir = (dir + 1) % 4; else { const nx = pos[0] + D[dir][0], ny = pos[1] + D[dir][1]; if (nx < 0 || ny < 0 || nx >= N || ny >= N || rocks.includes(nx + ',' + ny)) { crashed = true; clearInterval(timer); draw(`<div class="fb no">Not quite. Command ${i} (${c}) hits ${nx < 0 || ny < 0 || nx >= N || ny >= N ? 'the edge' : 'a rock'}.</div>`); return; } pos = [nx, ny]; }
      draw(); }, 380); };
    body.addEventListener('click', e => { const c = e.target.closest('[data-c]'), r = e.target.closest('[data-r]');
      if (c) { prog.push(c.dataset.c); draw(); }
      if (r) { if (r.dataset.r === 'run') run(); if (r.dataset.r === 'undo') { prog.pop(); reset(); draw(''); } if (r.dataset.r === 'clear') { prog = []; reset(); draw(''); } } });
    reset(); draw('');
    return { destroy() { clearInterval(timer); } };
  }
};
IX.vrOrAr = {
  title: 'Virtual or augmented reality?', code: ['C2.5'], goal: 'Sort each example.',
  notice: 'If you can still see the real room, it is augmented reality.',
  alt: '<ul><li>VR: a headset tour of the Moon’s surface; a flight simulator headset; a virtual walk inside a cell.</li><li>AR: a phone filter that adds glasses to your face; a 3D heart model on your desk through a tablet; a map app drawing arrows on the street view.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'vr', label: 'Virtual reality' }, { id: 'ar', label: 'Augmented reality' }], items: [
    { id: 'a', text: 'A headset tour of the Moon’s surface', bin: 'vr' }, { id: 'b', text: 'A pilot practising in a flight-simulator headset', bin: 'vr' }, { id: 'c', text: 'A virtual walk inside a plant cell', bin: 'vr' },
    { id: 'd', text: 'A phone filter that adds glasses to your face', bin: 'ar' }, { id: 'e', text: 'A 3D heart model sitting on your desk through a tablet camera', bin: 'ar' }, { id: 'f', text: 'Arrows drawn on the real street by a navigation app', bin: 'ar' }] }); }
};
IX.trainAI = {
  title: 'Train a tiny AI', code: ['C2.6'], activity: ['C2-A6'], goal: 'Teach a computer to tell ripe from unripe mangoes using examples, then test it.',
  notice: 'The AI only learns from the examples you give. Too few or unbalanced examples give wrong guesses: this is how bias enters real AI.',
  alt: '<p>Each mango has a colour value (green to yellow) and a softness value. You label examples as ripe or unripe. The AI guesses a new mango by finding the most similar labelled example (nearest neighbour). With good examples it guesses well; if you only label green mangoes, it cannot judge yellow ones.</p>',
  init(body) {
    let seed = 5; const r = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    const mk = () => { const ripe = r() > 0.5; return { c: ripe ? 0.55 + r() * 0.45 : r() * 0.55, s: ripe ? 0.5 + r() * 0.5 : r() * 0.5, ripe }; };
    let pool = Array.from({ length: 12 }, mk), train = [], test = mk();
    const col = c => `hsl(${110 - c * 70} 70% ${45 + c * 10}%)`;
    const guess = m => { if (!train.length) return null; let best = null, bd = 9; train.forEach(t => { const d = Math.hypot(t.c - m.c, t.s - m.s); if (d < bd) { bd = d; best = t; } }); return best.lab; };
    const mango = (m, i, extra) => `<button type="button" class="card" data-i="${i}" style="flex-direction:column;gap:4px" aria-label="Mango ${i + 1}: colour ${Math.round(m.c * 100)} percent yellow, softness ${Math.round(m.s * 100)} percent">${`<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><ellipse cx="20" cy="22" rx="${14 - m.s * 3}" ry="16" fill="${col(m.c)}"/><path d="M20 6q4-5 9-3" stroke="#5d4037" stroke-width="2" fill="none"/></svg>`}${extra || ''}</button>`;
    const draw = () => {
      body.innerHTML = `<p class="mut">Tap a mango, then label it. Each mango has a colour (green to yellow) and a softness.</p><div class="pool">${pool.map((m, i) => mango(m, i)).join('') || '<span class="mut">All examples labelled.</span>'}</div>
        <div class="ctl"><button class="btn" data-l="1">Label: ripe</button><button class="btn" data-l="0">Label: unripe</button></div>
        <p><b>Training examples: ${train.length}</b> (${train.filter(t => t.lab).length} ripe, ${train.filter(t => !t.lab).length} unripe)</p>
        <div class="readout"><p>New mango to test:</p>${mango(test, 'test')}<p aria-live="polite">${train.length ? `AI guess: <b>${guess(test) ? 'ripe' : 'unripe'}</b>. Truth: ${test.ripe ? 'ripe' : 'unripe'}. ${guess(test) === test.ripe ? 'Correct.' : 'Wrong: more or better examples would help.'}` : 'Label some examples first.'}</p><div class="ctl"><button class="btn sm" data-t>Test another mango</button><button class="btn sm" data-x>Start again</button></div></div>`;
    };
    let sel = null;
    body.addEventListener('click', e => { const m = e.target.closest('[data-i]'); if (m && m.dataset.i !== 'test') { sel = +m.dataset.i; H.$$('[data-i]', body).forEach(x => x.setAttribute('aria-pressed', String(x === m))); return; }
      const l = e.target.closest('[data-l]'); if (l && sel != null) { const x = pool.splice(sel, 1)[0]; train.push({ c: x.c, s: x.s, lab: l.dataset.l === '1' }); sel = null; draw(); return; }
      if (e.target.closest('[data-t]')) { test = mk(); draw(); } if (e.target.closest('[data-x]')) { pool = Array.from({ length: 12 }, mk); train = []; test = mk(); draw(); } });
    draw();
  }
};
IX.cloudSort = {
  title: 'In the cloud or on the device?', code: ['C2.6'], goal: 'Sort where each thing is stored or runs.',
  notice: 'If it works from any device after you log in, it lives in the cloud.',
  alt: '<ul><li>Cloud: photos backed up to Google Photos; a shared Google Doc; email in Gmail; files in OneDrive.</li><li>On the device: a calculator app; photos only in the phone gallery with no backup; a file on a USB pen drive.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'cl', label: 'Cloud' }, { id: 'dev', label: 'On the device' }], items: [
    { id: 'a', text: 'Photos backed up to Google Photos', bin: 'cl' }, { id: 'b', text: 'A Google Doc your group edits together', bin: 'cl' }, { id: 'c', text: 'Emails in Gmail', bin: 'cl' }, { id: 'd', text: 'Files saved in OneDrive', bin: 'cl' },
    { id: 'e', text: 'The phone’s calculator app', bin: 'dev' }, { id: 'f', text: 'Photos only in the gallery, never backed up', bin: 'dev' }, { id: 'g', text: 'A file on a USB pen drive', bin: 'dev' }] }); }
};

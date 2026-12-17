(function () {
  var data = {
    Education: [{
      img: 'Assets/UGA.jpeg', live: true,
      title: 'B.S. Computer Systems Engineering',
      summary: 'Freshman in the Morehead Honors College at the University of Georgia.',
      org: 'University of Georgia', date: 'Aug 2026 – Present',
      points: ['"NRKC" Godot Developer @ UGA Game Builders Club', 'Conducting Engineering Research under Dr. James Huff'],
      tags: ['LaTeX']
    }, {
      img: 'Assets/GT.jpeg', title: 'Dual Enrollment, Computer Science', summary: 'Dual enrolled in Computer Science at Georgia Tech.',
      org: 'Georgia Institute of Technology, 4.0 GPA', date: 'Aug 2025 – May 2026',
      points: [], tags: ['Python', 'Java']
    }, {
      img: 'Assets/GSU.jpeg', title: 'Dual Enrollment', summary: 'Dual enrolled at Georgia State University during grades 11 and 12.',
      org: 'Georgia State University', date: 'Aug 2024 – May 2026', points: [], tags: []
    }, {
      mark: 'DHS', title: 'High School Diploma', summary: 'Denmark High School, 4.56 GPA.',
      org: 'Denmark High School', date: 'Aug 2022 – May 2026',
      points: ['Debut Emory SPARC VR Competition Team (top 5 in the state, 2025-26)', 'National level FBLA qualifier'],
      tags: ['Python', 'Java']
    }],
    Experience: [{
      img: 'Assets/UGA.jpeg', live: true,
      title: 'Student Assistant', summary: 'Food service on a team in a fast-paced, high-volume dining hall.',
      org: 'UGA Dining Services', date: 'Aug 2026 – Present',
      points: ['Collaborated with team members to efficiently prepare and serve meals in a fast-paced, high-volume dining environment', 'Independently completed nightly closing procedures, preparing the dining hall for the next shift'],
      tags: []
    }, {
      title: 'Code Coach', img: 'Assets/the_coder_school.jpeg', summary: 'Led summer camps teaching Python with a focus on hardware.',
      org: 'theCoderSchool', date: 'May – Aug 2026',
      points: ['Led weekly summer camps as a Code Coach introducing students to programming through block-based coding and text-based Python, focusing on its applications in high-level hardware control',
        'Managed the preparation, slicing, and 3D printing of student CAD designs'],
      tags: ['Python', '3D printing']
    }, {
      title: 'Web Developer', img: 'Assets/npuplift_logo.jpeg', summary: 'Built a responsive website for a nonprofit tutoring association.',
      org: 'Uplift Academy', date: 'Mar – Jul 2025',
      points: ['Led development of the responsive website', 'Implemented a custom back-end learning management system, collaborating through GitHub'],
      tags: ['Web development', 'Git']
    }, {
      title: 'Web Developer', img: "Assets/swachh.png", summary: 'WordPress website for a local temple initiative.',
      org: 'Swachh Devalaya', date: 'Jan – May 2025',
      points: ['Developed and managed the site', 'Organized the layout and kept content updated', 'Taught the owner to maintain it independently'],
      tags: ['WordPress']
    }],
    Credentials: [{
      mark: 'GH', img: 'Assets/github.png', cert: 'https://www.linkedin.com/learning/certificates/49415d0244522140dc203175e5b5c21cfe07d8deae08c0cb1a8cb2614ca80fe4?u=76216298', title: 'Career Essentials in GitHub', summary: 'Professional Certificate from GitHub.',
      org: 'GitHub', date: 'Professional Certificate', points: [], tags: []
    }, {
      mark: 'ITS', img: 'Assets/ITS.png', cert: 'https://www.credly.com/badges/a64e8679-8ab1-4357-9e8d-c050bca97b12/linked_in_profile', title: 'IT Specialist: Software Development', summary: 'Certification from Certiport.',
      org: 'Certiport', date: 'Certification', points: [], tags: []
    }, {
      mark: 'DK', img: 'Assets/docker.jpeg', cert: 'https://www.linkedin.com/learning/certificates/585c778b5e9aa2caf070bdc2573ea18acd7da59017a1284eb1468328ffe8e803?u=76216298&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BVToMM6wRQcWg00E7nk825Q%3D%3D', title: 'Docker Foundations', summary: 'Professional Certificate from Docker.',
      org: 'Docker', date: 'Professional Certificate', points: [], tags: []
    }, {
      mark: 'IBM', img: 'Assets/IBM.jpeg', cert: 'https://www.credly.com/badges/dd216c84-f2fe-43ec-9b8e-bdf74dd8a88a/linked_in_profile', title: 'Web Development Fundamentals', summary: 'Certificate from IBM.',
      org: 'IBM', date: 'Certificate', points: [], tags: []
    }, {
      mark: 'IBM', img: 'Assets/IBM.jpeg', cert: 'https://www.credly.com/badges/6bf89c25-a9a3-4612-ac20-a17cb1baa4f1/linked_in_profile', title: 'User Experience Design Fundamentals', summary: 'Certificate from IBM.',
      org: 'IBM', date: 'Certificate', points: [], tags: []
    }, {
      title: 'National Cyber Scholarship Finalist 2024', img: 'Assets/cyber_badge.png', cert: 'https://badges.parchment.com/public/assertions/QaP2RIR7Q-2PPtSH3zuZ7Q',
      summary: 'CyberStart America Scholarship Finalist',
      org: 'National Cyber Scholarship Foundation', date: '2024',
      date: 'Badge',
    }, {
      mark: '★',
      title: 'Honors & Awards',
      summary: 'Academic, computing, and cybersecurity recognitions',
      org: 'College Board, FBLA, and more', date: '2024 – 2026',
      points: ['CTAE Medallion, Forsyth County Schools (2026)', 'AP Scholar with Distinction (2025, 2026)',
        'National School Recognition Award, College Board (2025)', 'FBLA NLC Qualifier, Computer Applications (2025)'],
      tags: []
    }]
  };

  var section = document.getElementById('background');
  if (!section) return console.error('background.js: no <section id="background"> found');
  function tab(name, on) {
    return '<button class="bg-tab" type="button" data-cat="' + name + '" aria-pressed="' + on + '">' + name + ' <span>&gt;</span></button>';
  }
  section.innerHTML = '<div class="wrap"><div class="sec-head"><h2>background</h2></div><div class="bg-split">' +
    '<div class="win focused"><div class="win-bar"></span><span class="win-path bg-path"></span></div>' +
    '<div class="bg-body"><div class="bg-feed"><div class="bg-list"></div></div><div class="bg-marks"></div></div></div>' +
    '<div class="bg-rail">' + tab('Education', true) + tab('Experience', false) + tab('Credentials', false) + '</div></div></div>';

  var feed = document.querySelector('.bg-feed');
  var list = document.querySelector('.bg-list');
  var marks = document.querySelector('.bg-marks');
  var path = document.querySelector('.bg-path');
  var tabs = document.querySelectorAll('.bg-tab');
  var current = 'Education', index = 0, cards = [], last = 0, startY = null;
  var PEEK = 56; // height of the sliver above and below

  function card(e) {
    var mark = String(e.mark || '').replace(/</g, '&lt;');
    var points = e.points || [], tags = e.tags || [], links = (e.links || []).slice();
    if (e.cert) links.push(['View credential', e.cert]);
    var drawer = '';
    if (points.length) drawer += '<ul>' + points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>';
    if (tags.length || links.length) drawer += '<div class="tags">' +
      tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') +
      links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('') + '</div>';
    return '<article class="card" tabindex="0">' +
      (e.live ? '<span class="live-dot" role="img" aria-label="Ongoing" title="Ongoing"></span>' : '') +
      '<div class="card-top"><div class="thumb">' + mark +
      (e.img ? '<img src="' + e.img + '" alt="" onerror="this.remove()">' : '') + '</div>' +
      '<div class="card-text"><h3>' + e.title + '</h3><p class="card-sum">' + e.summary + '</p>' +
      '<div class="card-meta">' + e.org + ' | ' + e.date + '</div></div></div>' +
      (drawer ? '<div class="drawer"><div>' + drawer + '</div></div>' : '') + '</article>';
  }

  function can(dir) { return index + dir >= 0 && index + dir < cards.length; }

  // Closed height of one card, including its divider
  function closed(c) { return c.querySelector('.card-top').offsetHeight + 1; }

  function show(i) {
    index = Math.max(0, Math.min(cards.length - 1, i));
    cards.forEach(function (c, n) { c.classList.toggle('active', n === index); });
    Array.prototype.forEach.call(marks.children, function (m, n) { m.setAttribute('aria-current', n === index); });
    var above = cards.slice(0, index).reduce(function (sum, c) { return sum + closed(c); }, 0);
    list.style.transform = 'translateY(' + ((index ? PEEK : 0) - above) + 'px)';
    feed.classList.toggle('above', index > 0);
    feed.classList.toggle('below', index < cards.length - 1);
  }

  function size() {
    var tallest = Math.max.apply(null, cards.map(function (c) {
      var d = c.querySelector('.drawer > div');
      return closed(c) + (d ? d.scrollHeight : 0);
    }));
    feed.style.height = (tallest + PEEK * (cards.length > 1 ? 2 : 0)) + 'px';
  }

  function render() {
    var items = data[current].slice();
    path.textContent = '~/background/' + current.toLowerCase();
    list.innerHTML = items.map(card).join('');
    cards = Array.prototype.slice.call(list.children);
    marks.innerHTML = '';
    cards.forEach(function (c, i) {
      c.addEventListener('click', function () { show(i); });
      c.addEventListener('focus', function () { show(i); });
      var m = document.createElement('button');
      m.type = 'button';
      m.setAttribute('aria-label', 'Show entry ' + (i + 1));
      m.addEventListener('click', function () { show(i); });
      if (cards.length > 1) marks.appendChild(m);
    });
    size();
    show(0);
  }

  feed.addEventListener('wheel', function (e) {
    var dir = Math.sign(e.deltaY), busy = Date.now() - last < 250;
    if (e.ctrlKey || !dir || (!can(dir) && !busy)) return;
    e.preventDefault();
    if (busy || Math.abs(e.deltaY) < 4) return;
    last = Date.now();
    show(index + dir);
  }, { passive: false });
  feed.addEventListener('touchstart', function (e) { startY = e.touches[0].clientY; }, { passive: true });
  feed.addEventListener('touchmove', function (e) {
    if (startY === null) { e.preventDefault(); return; }
    var dy = startY - e.touches[0].clientY, dir = Math.sign(dy);
    if (!dir || !can(dir)) return;
    e.preventDefault();
    if (Math.abs(dy) > 35) { show(index + dir); startY = null; }
  }, { passive: false });
  feed.addEventListener('keydown', function (e) {
    var dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!dir || !can(dir)) return;
    e.preventDefault();
    show(index + dir);
    cards[index].focus({ preventScroll: true });
  });

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      current = t.dataset.cat;
      tabs.forEach(function (q) { q.setAttribute('aria-pressed', q === t); });
      render();
    });
  });
  window.addEventListener('resize', function () { size(); show(index); });
  if (document.fonts) document.fonts.ready.then(function () { size(); show(index); });
  render();
})();

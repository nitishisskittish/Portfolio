(function () {

    var floats = document.querySelectorAll('.float');
    var topZ = 2;
    floats.forEach(function (win) {
        var bar = win.querySelector('.win-bar');
        var x = 0, y = 0, startX, startY;

        win.addEventListener('pointerdown', function () {
            floats.forEach(function (w) { w.classList.remove('focused'); });
            win.classList.add('focused');
            win.style.zIndex = ++topZ;
        });
        bar.addEventListener('pointerdown', function (e) {
            if (window.innerWidth <= 720) return;
            startX = e.clientX - x;
            startY = e.clientY - y;
            bar.setPointerCapture(e.pointerId);
        });
        bar.addEventListener('pointermove', function (e) {
            if (!bar.hasPointerCapture(e.pointerId)) return;
            x = e.clientX - startX;
            y = e.clientY - startY;
            win.style.translate = x + 'px ' + y + 'px';
        });
        bar.addEventListener('dblclick', function () {  // snap back
            x = y = 0;
            win.style.translate = '';
        });
    });

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.addEventListener('load', function () {
        setTimeout(function () {
            var terminal = document.querySelector('.terminal');
            if (terminal) terminal.classList.add('in');
        }, 3000);
    });

    var sections = ['about', 'background', 'stack', 'projects', 'contact'].map(function (id) {
        return document.getElementById(id);
    });
    var btns = document.querySelectorAll('.ws-btn');

    function updateActiveWorkspace() {
        var refY = parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop) + 1; // Allow for subpixel anchor alignment.
        var activeIndex = 0;
        sections.forEach(function (s, i) {
            if (!s) return;
            var top = s.getBoundingClientRect().top;
            if (top <= refY) activeIndex = i;
        });
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom) activeIndex = sections.length - 1;
        btns.forEach(function (b, i) {
            b.classList.toggle('active', i === activeIndex);
            if (i === activeIndex) b.setAttribute('aria-current', 'location');
            else b.removeAttribute('aria-current');
        });
    }

    var updateScheduled = false;
    function scheduleWorkspaceUpdate() {
        if (updateScheduled) return;
        updateScheduled = true;
        window.requestAnimationFrame(function () {
            updateScheduled = false;
            updateActiveWorkspace();
        });
    }

    window.addEventListener('scroll', scheduleWorkspaceUpdate, { passive: true });
    window.addEventListener('resize', scheduleWorkspaceUpdate);
    updateActiveWorkspace();

    function revealGroup(items, opts) {
        opts = opts || {};
        var io = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry, i) {
                if (entry.isIntersecting) {
                    var delay = opts.stagger ? i * opts.stagger : 0;
                    setTimeout(function () { entry.target.classList.add('in'); }, delay);
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: opts.threshold || 0.2 });
        items.forEach(function (el) { io.observe(el); });
    }
    revealGroup(document.querySelectorAll('.sec-head'), { threshold: 0.4 });
    revealGroup(document.querySelectorAll('.launcher'), { threshold: 0.15 });
    revealGroup(document.querySelectorAll('.tile-layout .win'), { stagger: 100, threshold: 0.2 });
    revealGroup(document.querySelectorAll('.toasts .toast'), { stagger: 90, threshold: 0.3 });

    var boot = document.getElementById('boot');
    if (reduce) {
        boot.remove();
        var t0 = document.querySelector('.terminal');
        if (t0) t0.classList.add('in');
        return;
    }

    boot.innerHTML =
        '<div class="boot-intro">' +
        '<div class="boot-mark" aria-label="N K">' +
        '<span class="boot-mark-n">N</span>' +
        '<span class="boot-mark-k">K</span>' +
        '</div>' +
        '<div class="boot-name">NITISH KETTAY</div>' +
        '<div class="boot-role">HARDWARE / SOFTWARE</div>' +
        '<div class="boot-progress" aria-hidden="true"><span></span></div>' +
        '</div>';
    var lineEls = boot.querySelectorAll('.line');
    lineEls.forEach(function (el, i) {
        setTimeout(function () { el.classList.add('visible'); }, 600 + i * 210);
    });
    var skip = function () {
        boot.style.transition = 'opacity .35s ease';
        boot.style.opacity = 0;
        var t = document.querySelector('.terminal');
        if (t) t.classList.add('in');
        setTimeout(function () { boot.remove(); }, 360);
        window.removeEventListener('click', skip);
        window.removeEventListener('keydown', skip);
    };
    setTimeout(skip, 2800);
    window.addEventListener('click', skip);
    window.addEventListener('keydown', skip);
})();

document.getElementById('year').textContent = new Date().getFullYear();

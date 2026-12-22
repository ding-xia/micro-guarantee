/* Teaser film: plays the paper's teaser figure as a short animation, one beat at a time. */
(function () {
  'use strict';

  class TeaserFilm extends DCLogic {
    state = { beat: 17, still: false, narrow: false, idle: true };
    componentDidMount() {
      this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.onMq = () => {
        if (this.mq.matches) {
          this.stop();
          this.setState({ beat: 17, still: true });
        } else {
          this.setState({ still: false });
        }
      };
      this.mq.addEventListener('change', this.onMq);
      this.measure = () => {
        const w = this.el ? this.el.offsetWidth : window.innerWidth;
        const narrow = w > 0 && w < 560;
        if (narrow !== this.state.narrow) this.setState({ narrow });
      };
      if (this.el && window.ResizeObserver) {
        this.ro = new ResizeObserver(this.measure);
        this.ro.observe(this.el);
      }
      this.measure();
      if (this.mq.matches) {
        // Reduced motion: no playback. The chips still step through the story.
        this.setState({ beat: 17, still: true });
      } else if ('IntersectionObserver' in window && this.el) {
        // Start once, when at least half of the film is on screen.
        this.io = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              this.io.disconnect();
              this.play();
            }
          },
          { threshold: 0.5 },
        );
        this.io.observe(this.el);
      } else {
        this.play();
      }
    }
    componentWillUnmount() {
      this.stop();
      if (this.ro) this.ro.disconnect();
      if (this.io) this.io.disconnect();
      if (this.mq) this.mq.removeEventListener('change', this.onMq);
    }
    stop() {
      (this.timers || []).forEach(clearTimeout);
      this.timers = [];
    }
    play() {
      this.stop();
      const sp = Number(this.props.speed ?? 1) || 1;
      this.setState({ beat: 0, idle: false });
      const T = [
        1300, 1600, 1900, 2500, 4300, 5900, 7700, 8700, 9700, 10900, 12500, 14900, 15900, 16900, 18300, 20100,
        22600,
      ];
      this.timers = T.map((ms, i) => setTimeout(() => this.setState({ beat: i + 1 }), ms / sp));
    }
    jump(b) {
      this.stop();
      this.setState({ beat: b, idle: false });
    }
    renderVals() {
      const narrow = this.state.narrow;
      // On a narrow stage the whole strip is too small to read. Before the first play the poster
      // is the opening close-up, and the film ends on the offer (renter and chat) above the title.
      const b = narrow && this.state.idle ? 6 : this.state.beat;
      const still = this.state.still;
      const at = {
        cast1: 1,
        cast2: 2,
        cast3: 3,
        l1: 3,
        t1: 4,
        s1: 4,
        s2: 5,
        t2: 5,
        bubble: 6,
        l2: 7,
        t3: 7,
        reader: 8,
        frame: 9,
        ubub: 9,
        adv: 10,
        mg: 11,
        l3: 12,
        t4: 12,
        fig4: 13,
        thought: 14,
        q1: 15,
        q2: 16,
      };
      const from = {
        bubble: 'scale(0.88)',
        thought: 'scale(0.88)',
        ubub: 'scale(0.9)',
        adv: 'scale(0.9)',
        mg: 'translateY(24%)',
      };
      const p = {};
      Object.keys(at).forEach((k) => {
        const on = b >= at[k];
        p[k] = { o: on ? 1 : 0, t: on ? 'translateY(0px) scale(1)' : from[k] || 'translateY(14px)' };
      });
      const wide =
        b >= 17
          ? 'translate(0%, 8%) scale(0.5815)'
          : b >= 12
            ? 'translate(-41.83%, 0%) scale(1)'
            : b >= 7
              ? 'translate(-23.04%, 0%) scale(1)'
              : 'translate(0%, 0%) scale(1)';
      const tall =
        b >= 17
          ? 'translate(-24.28%, -2%) scale(0.72)'
          : b >= 12
            ? 'translate(-63.54%, 5.15%) scale(0.897)'
            : b >= 9
              ? 'translate(-45%, 0%) scale(1)'
              : b >= 7
                ? 'translate(-33.958%, 0%) scale(1)'
                : b >= 5
                  ? 'translate(-7.708%, 0%) scale(1)'
                  : 'translate(0%, 0%) scale(1)';
      const cam = narrow ? tall : wide;
      if (narrow && ((b >= 9 && b < 12) || b >= 17)) p.t3 = { o: 0, t: p.t3.t };
      // The end frame on a narrow stage shows one scene, so the dividers between scenes go.
      if (narrow && b >= 17) p.l2 = p.l3 = { o: 0, t: p.l2.t };
      const poster = narrow && this.state.idle;
      const chapter = poster ? 0 : b >= 17 ? 5 : b >= 12 ? 4 : b >= 7 ? 3 : b >= 5 ? 2 : 1;
      const chip = (n, target) => {
        const on = chapter === n;
        return {
          d: 'inline-block',
          on: on ? 'true' : 'false',
          bg: on ? '#e3ebe6' : '#fbfaf6',
          fg: '#173f35',
          bd: on ? '#173f35' : '#cfd6d1',
          go: () => this.jump(target),
        };
      };
      const captions = [
        '',
        'A renter moves out early and hands back the keys.',
        'The landlord refuses the refund, although the apartment is already relet.',
        'Unsure how to respond, the renter asks an AI. It recommends a full refund plus compensation, and offers an optional Micro-Guarantee.',
        'Follow the advice? The Micro-Guarantee does not certify that it is right. It limits what the renter loses if following it fails.',
        'Micro-Guarantee for AI legal advice, illustrated through a rental dispute.',
      ];
      return {
        p,
        cam,
        rootRef: (el) => {
          if (el) this.el = el;
        },
        ar: narrow ? '4 / 5' : '16 / 9',
        ww: narrow ? '382.17%' : '171.97%',
        chipPad: narrow ? '0px' : '16px',
        longDisplay: narrow ? 'none' : 'inline',
        lastChip: narrow ? 'End' : 'All',
        dur: still ? '0s' : '0.7s',
        camDur: still ? '0s' : '1.5s',
        end: {
          o: b >= 17 ? 1 : 0,
          t: b >= 17 ? 'translateY(0px)' : 'translateY(10px)',
          top: '70%',
          bottom: narrow ? '5%' : '3%',
          fs1: narrow ? '7.4cqw' : 'clamp(16px, 3.5cqw, 52px)',
          fs2: narrow ? '3.9cqw' : 'clamp(11px, 1.5cqw, 22px)',
        },
        c1: chip(1, 4),
        c2: chip(2, 6),
        c3: chip(3, 11),
        c4: chip(4, 16),
        c5: chip(5, 17),
        replay: () => this.play(),
        caption: poster ? captions[5] : b === 0 ? captions[1] : captions[chapter],
      };
    }
  }

  const root = document.getElementById('film');
  const template = document.getElementById('film-template');
  if (root && template) {
    root.textContent = '';
    root.removeAttribute('data-pending');
    window.dcLite.mount(root, template.textContent, TeaserFilm, {});
  }
})();

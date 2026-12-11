import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Eases mouse-wheel and trackpad scrolling, and glides to #section links. Touch screens keep their
// native momentum, and visitors who ask for reduced motion get plain scrolling.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  new Lenis({
    autoRaf: true,
    anchors: true, // honours the scroll-padding-top that keeps headings clear of the nav
    stopInertiaOnNavigate: true,
  });
}

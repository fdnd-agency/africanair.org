<script>
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

  gsap.registerPlugin(MorphSVGPlugin);

  let btn;
  let sunCircle;
  let sunRays;
  let moonPath;
  let isDark = false;

  onMount(() => {
    // 1. Convert <circle> to a morphable <path> and capture the new element
    const [mainPath] = MorphSVGPlugin.convertToPath(sunCircle);

    // 2. Match initial OS theme without animating
    isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";

    if (!isDark) {
      gsap.set(mainPath, { morphSVG: moonPath });
      gsap.set(sunRays, { scale: 0, opacity: 0, svgOrigin: "12 12" });
    }

    // 3. Toggle on click
    const toggle = () => {
      isDark = !isDark;
      document.documentElement.dataset.theme = isDark ? "dark" : "light";

      gsap.to(mainPath, {
        duration: 0.4,
        morphSVG: isDark ? mainPath : moonPath,
        ease: "power2.inOut"
      });

      gsap.to(sunRays, {
        duration: 0.3,
        scale: isDark ? 1 : 0,
        opacity: isDark ? 1 : 0,
        svgOrigin: "12 12"
      });
    };

    btn.addEventListener("click", toggle);
    return () => btn.removeEventListener("click", toggle);
  });
</script>

<button bind:this={btn}>
  <svg viewBox="0 0 24 24">
    <circle bind:this={sunCircle} cx="12" cy="12" r="4"></circle>

    <g bind:this={sunRays}>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </g>

    <path bind:this={moonPath} d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" style="display: none"></path>
  </svg>
  <span>Theme</span>
</button>

<style>
  button {
    border: none;
    font: inherit;
    color: inherit;
    cursor: pointer;
    background-color: var(--background-primary);
    border-radius: var(--border-radius-s);
    padding: var(--spacing-2xs);
    transition: background-color 0.15s ease-out;
    display: flex;
    flex-direction: column;
    align-items: center;

    &:hover {
      background-color: var(--text-primary);

      svg,
      span {
        stroke: var(--text-inverse);
        color: var(--text-inverse);
      }
    }

    svg {
      transition: color 0.15s ease-out;

      width: 1.5rem;
      height: 1.5rem;

      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  }

  :global(html[data-theme="light"]) {
    color-scheme: light;
  }

  :global(html[data-theme="dark"]) {
    color-scheme: dark;
  }
</style>

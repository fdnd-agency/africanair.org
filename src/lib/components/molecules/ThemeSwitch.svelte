<script>
  import { onMount } from "svelte";
  import gsap from "gsap";
  import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

  gsap.registerPlugin(MorphSVGPlugin);

  onMount(() => {
    const html = document.documentElement;

    MorphSVGPlugin.convertToPath(".sun-circle");

    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      html.classList.add("light");

      gsap.set(".sun-circle", { morphSVG: ".moon-icon" });
      gsap.set(".sun-rays", { opacity: 0 });
    } else {
      html.classList.add("dark");
    }

    html.classList.add("gsap-ready");
  });

  function toggleTheme() {
    const html = document.documentElement;
    const isLight = html.classList.toggle("light");
    html.classList.toggle("dark");

    let circleDuration = 0.5;
    let raysDuration = 0.25;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      circleDuration = 0;
      raysDuration = 0;
    }

     if (isLight) {
      gsap.to(".sun-circle", {duration: circleDuration, morphSVG: ".moon-icon"});
      gsap.to(".sun-rays",  {duration: raysDuration, opacity: 0});
    } else {
      gsap.to(".sun-circle", {duration: circleDuration, morphSVG: ".sun-circle"});
      gsap.to(".sun-rays", {duration: raysDuration, opacity: 1});
    }
  }
</script>

<button title="Toggle colour theme" id="theme-switch" onclick={toggleTheme}>
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <circle class="sun-circle" cx="12" cy="12" r="4"></circle>
    <g class="sun-rays">
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </g>

    <path class="moon-icon" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
  <span>Theme</span>
</button>

<style>
  button {
    display: none;
    border: none;
    margin-left: auto;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 0.5rem;
    background: none;
    color: inherit;
    justify-items: center;
    gap: var(--spacing-2xs);

    svg {
      display: block;
    }

    span {
      font-size: var(--font-size-s);
    }

    &:hover {
      background-color: var(--background-primary-inverse);
      color: var(--text-inverse)
    }
  }

  .moon-icon {
    opacity: 0;
  }

  @media (prefers-color-scheme: light) {
    :global(html:not(.gsap-ready)) {
      .sun-circle,
      .sun-rays {
        opacity: 0;
      }

      .moon-icon {
        opacity: 1;
      }
    }
  }

  @supports (color-scheme: dark light) {
    button {
      display: grid;
    }
  }
</style>
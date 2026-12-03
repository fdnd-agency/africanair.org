<script>
  import { onNavigate, afterNavigate } from "$app/navigation"
  import gsap from "gsap"
  import Logo from "$lib/components/atoms/Logo.svelte"

  let overlay
  let reveal
  let active = false

  onNavigate(({ from, to }) => {
    if (from?.url.pathname === to?.url.pathname) return
    active = true

    return new Promise((resolve) => {
      gsap.set(reveal, { clipPath: "inset(0 100% 0 0)" })
      gsap.to(overlay, { autoAlpha: 1, duration: 0.25, onComplete: resolve })
    })
  })

  afterNavigate(() => {
    if (!active) return
    active = false

    gsap
      .timeline()
      .to(reveal, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.8,
        ease: "power2.inOut",
      })
      .to(overlay, { autoAlpha: 0, duration: 0.3 })
  })
</script>

<div class="overlay" bind:this={overlay}>
  <div class="stack">
    <div class="base"><Logo /></div>
    <div class="reveal" bind:this={reveal}><Logo /></div>
  </div>
</div>

<style>
  .overlay {
    position: fixed;
    z-index: 1;
    display: grid;
    place-items: center;
    background: var(--background-primary-inverse);
    opacity: 0;
    visibility: hidden;

      .stack {
        display: grid;
        &.stack > * {
            grid-area: 1 / 1;
        }

        .base {
            opacity: .3;
        }

        .reveal {
            clip-path: inset(0 100% 0 0);
        }
    }
  }
</style>

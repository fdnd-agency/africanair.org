<script>
  import '$lib/assets/styles/stylesheet.css';
  import favicon from '$lib/assets/icons/favicon.svg';
  import Header from '$lib/components/organisms/Header.svelte';
  import { onMount } from 'svelte';
  import { onNavigate } from '$app/navigation';

  const soundLength = 1.5;
  const fadeIN = 0.6;   
  const fadeOUT = 0.6;
  const volume = 0.6;

  let { children } = $props();

  let planeSound;
  let fadeFrame;

  onMount(() => {
    planeSound = new Audio('/airplanesound.mp3');
    planeSound.preload = 'auto';
    planeSound.volume = 0;
  });

  function playMiddle() {
    if (!planeSound || !Number.isFinite(planeSound.duration)) return;

    cancelAnimationFrame(fadeFrame);

    const clip = Math.min(soundLength, planeSound.duration);
    planeSound.currentTime = Math.max(0, (planeSound.duration - clip) / 2);
    planeSound.volume = 0;
    planeSound.play().catch(console.log);

    const start = performance.now();

    function tick(now) {
      const t = (now - start) / 1000; 

      if (t >= clip) {
        planeSound.pause();
        planeSound.volume = 0;
        return;
      }

      const fadeIn = Math.min(1, t / fadeIN);
      const fadeOut = Math.min(1, (clip - t) / fadeOUT);
      planeSound.volume = volume * Math.min(fadeIn, fadeOut);

      fadeFrame = requestAnimationFrame(tick);
    }

    fadeFrame = requestAnimationFrame(tick);
  }

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;

    playMiddle();

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="transition-plane" aria-hidden="true"></div>

<Header />
{@render children()}
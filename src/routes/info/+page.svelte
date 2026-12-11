<script>
  import { onMount } from 'svelte';

  let triggerEl;
  let popoverEl;
  let hideTimeout;

  function showPopover() {
    clearTimeout(hideTimeout);
    if (popoverEl && !popoverEl.matches(':popover-open')) {
      popoverEl.showPopover();
    }
  }

  function hidePopover() {
    hideTimeout = setTimeout(() => {
      if (popoverEl && popoverEl.matches(':popover-open')) {
        popoverEl.hidePopover();
      }
    }, 150);
  }

  function handlePointerEnter(e) {
    if (e.pointerType === 'mouse') showPopover();
  }

  function handlePointerLeave(e) {
    if (e.pointerType === 'mouse') hidePopover();
  }

  onMount(() => {
    return () => clearTimeout(hideTimeout);
  });
</script>

<button
  bind:this={triggerEl}
  popovertarget="info-popover"
  class="trigger"
  id="trigger-btn"
  onpointerenter={handlePointerEnter}
  onpointerleave={handlePointerLeave}
>
  Hover or Click Me
</button>

<div
  bind:this={popoverEl}
  id="info-popover"
  popover="auto"
  class="popover"
  onpointerenter={handlePointerEnter}
  onpointerleave={handlePointerLeave}
>
  <h4>Anchored Popover</h4>
  <p>
    This opens on hover via JS, stays open if you move your cursor inside it, and still works on
    click via <code>popovertarget</code>.
  </p>
</div>

<style>
  :global(*),
  :global(*::before),
  :global(*::after) {
    box-sizing: border-box;
  }

  :global(body) {
    font-family: system-ui, -apple-system, sans-serif;
    display: grid;
    place-items: center;
    min-height: 100vh;
    margin: 0;
    background-color: #f8fafc;
    color: #0f172a;
  }

  /* 1. Trigger Button */
  .trigger {
    anchor-name: --info-trigger;
    padding: 0.65rem 1.25rem;
    font-size: 0.95rem;
    font-weight: 500;
    color: #ffffff;
    background-color: #2563eb;
    border: none;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .trigger:hover,
  .trigger:focus-visible {
    background-color: #1d4ed8;
  }

  /* 2. Anchored Popover */
  .popover {
    position-anchor: --info-trigger;

    /* Reset default browser popover centering */
    margin: 0;
    inset: auto;

    /* Position directly below the trigger, centered horizontally */
    top: calc(anchor(bottom) + 8px);
    justify-self: anchor-center;

    /* Flip above if there isn't enough space below */
    position-try-fallbacks: flip-block;

    /* Styling */
    width: max-content;
    max-width: 280px;
    padding: 0.85rem 1rem;
    font-size: 0.875rem;
    line-height: 1.45;
    color: #1e293b;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 0.6rem;
    box-shadow:
      0 10px 15px -3px rgb(0 0 0 / 0.1),
      0 4px 6px -4px rgb(0 0 0 / 0.1);

    /* Smooth entrance/exit animation */
    opacity: 0;
    transform: translateY(-4px);
    transition:
      opacity 0.15s ease,
      transform 0.15s ease,
      display 0.15s allow-discrete,
      overlay 0.15s allow-discrete;
  }

  /* Open state */
  .popover:popover-open {
    opacity: 1;
    transform: translateY(0);
  }

  /* Starting style for entry animation */
  @starting-style {
    .popover:popover-open {
      opacity: 0;
      transform: translateY(-4px);
    }
  }

  .popover h4 {
    margin: 0 0 0.25rem 0;
    font-size: 0.9rem;
    color: #0f172a;
  }

  .popover p {
    margin: 0;
    color: #475569;
  }

  /* 3. Fallback for browsers without CSS Anchor Positioning */
  @supports not (anchor-name: --a) {
    .popover {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
</style>
<script>
  import '$lib/assets/styles/stylesheet.css';
  import favicon from '$lib/assets/icons/favicon.svg';
  import Header from '$lib/components/organisms/Header.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<!-- element that the plane will be so it can detect in the view transition  -->
<div class="transition-plane" aria-hidden="true"></div>

<Header />
{@render children()}
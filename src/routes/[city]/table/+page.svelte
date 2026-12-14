<script>
  import SearchBar from "$lib/components/atoms/SearchBar.svelte";
  import MeasurementListItem from "$lib/components/molecules/MeasurementListItem.svelte";
  import Viewtoggle from "$lib/components/molecules/Viewtoggle.svelte";
  import DatePicker from "$lib/components/molecules/DatePicker.svelte";
  import SortDropdown from "$lib/components/atoms/SortDropdown.svelte";
  import { fly } from "svelte/transition";
  import { flip } from "svelte/animate";

  let { data } = $props();

  let searchQuery = $state(data.searchInput || "");
  let sortBy = $state("highest");

  let sortedAndFilteredPoints = $derived.by(() => {
    const filtered = data.points.filter((point) =>
      point.location?.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return filtered.toSorted((a, b) => {
      if (sortBy === "name-asc") {
        return (a.location || "").localeCompare(b.location || "");
      }

      if (sortBy === "name-desc") {
        return (b.location || "").localeCompare(a.location || "");
      }

      const rawA = a.measurements[0]?.value;
      const rawB = b.measurements[0]?.value;

      const isEmptyA = rawA === null || rawA === undefined;
      const isEmptyB = rawB === null || rawB === undefined;

      // Items zonder meting altijd onderaan houden
      if (isEmptyA && isEmptyB) {
        return 0;
      }

      if (isEmptyA) {
        return 1;
      }

      if (isEmptyB) {
        return -1;
      }

      const valueA = parseFloat(rawA);
      const valueB = parseFloat(rawB);

      if (sortBy === "lowest") {
        return valueA - valueB;
      }

      return valueB - valueA;
    });
  });
</script>

<svelte:head>
  <title>Air Quality Measurements - Table View</title>
</svelte:head>

<main>
  <Viewtoggle />
  <div class="wrapper">
    <SortDropdown value={sortBy} onchange={(newValue) => (sortBy = newValue)} />
    <SearchBar
      value={searchQuery}
      oninput={(newValue) => (searchQuery = newValue)}
    />
  </div>
  <section>
    {#each sortedAndFilteredPoints as point (point.id)}
      <div
        in:fly={{ y: 15, duration: 250 }}
        out:fly={{ y: -15, duration: 200 }}
        animate:flip={{ duration: 250 }}
      >
        <MeasurementListItem {point} />
      </div>
    {/each}
  </section>
</main>

<style>
  main {
    max-width: 64ch;
  }

  section {
    display: grid;
    gap: var(--spacing-m);
    padding: var(--spacing-m);
  }

  .wrapper {
    background: var(--background-secondary);
    padding: var(--spacing-l);
    display: grid;
    gap: var(--spacing-m);
    container-type: inline-size;

    @media (min-width: 375px) {
      grid-template-columns: 1fr 1fr;
    }
  }
</style>

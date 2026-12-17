<!-- src/lib/components/atoms/SortDropdown.svelte -->
<script>
  let { value = "highest", onchange } = $props();
</script>

<select
  aria-label="Sort measurements"
  {value}
  onchange={(e) => onchange?.(e.currentTarget.value)}
>
  <option value="highest">Highest NO₂</option>
  <option value="lowest">Lowest NO₂</option>
  <option value="name-asc">Name (A-Z)</option>
  <option value="name-desc">Name (Z-A)</option>
</select>

<svg viewBox="0 0 12 8" aria-hidden="true">
  <polygon points="0,0 12,0 6,8" />
</svg>

<style>
  select {
    appearance: none;
    width: 100%;
    cursor: pointer;
    border: 1.5px solid var(--primary);
    border-radius: var(--border-radius-l);
    background-color: var(--background-primary);
    color: var(--primary);
    font-family: inherit;
    font-size: var(--font-size-s);
    font-weight: 600;
    padding: var(--spacing-s) var(--spacing-3xl) var(--spacing-s)
      var(--spacing-l);
    text-align: center;
    grid-column: 1 / 2;
    grid-row: 1 / 2;

    @container (min-width: 300px) {
      grid-column: 2 / 3;
      grid-row: 1 / 2;
    }
  }

  svg {
    width: 0.7rem;
    height: 0.45rem;
    fill: var(--primary);
    justify-self: end;
    align-self: center;
    margin-right: var(--spacing-l);
    pointer-events: none;
    grid-column: 1 / 2;
    grid-row: 1 / 2;

    @container (min-width: 300px) {
      grid-column: 2 / 3;
      grid-row: 1 / 2;
    }
  }
</style>

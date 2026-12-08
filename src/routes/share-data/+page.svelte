<script>
  import ApiDocumentationCard from "$lib/components/molecules/ApiDocumentationCard.svelte";
  import DisclaimerCard from "$lib/components/molecules/DisclaimerCard.svelte";
  import DataCard from "$lib/components/molecules/DataCard.svelte";
  import DownloadCard from "$lib/components/molecules/DownloadCard.svelte";

  let { data } = $props();
</script>

<main>
  <h1>Share data</h1>

  <div>
    <!-- Requesting the API -->
    <DataCard />

    <!-- Dataset download -->
    <DownloadCard downloads={data.downloads} />

    <!-- Disclaimer -->
    <DisclaimerCard />
  </div>

  <!-- API documentation -->
  <ApiDocumentationCard documentation={data.documentation} />
</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-m);
    padding-inline: var(--spacing-m);
    /* max-width: 80%; */

    h1 {
      border-radius: var(--border-radius-m);
    }

    div {
      display: contents;
      gap: var(--spacing-m);

      > :global(:last-child) {
        order: 1;
      }


      @media (width > 768px) {
        display: grid;
        gap: var(--spacing-m);
        grid-template-columns: 1fr 1fr;

        > :global(:last-child) {
          grid-column: 1 / -1;
        }
      }

      @media (width > 1100px) {

        grid-template-columns: repeat(3, 1fr);
        > :global(:last-child) {
          grid-column: auto;
        }
      }
    }
  }
</style>

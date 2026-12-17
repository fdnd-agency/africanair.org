<script>
  import Cloud from "$lib/assets/images/Cloud.svg";

  let { downloads } = $props();
</script>

<section>
  <img src={Cloud} alt="Cloud svg" />

  <h2>Download</h2>

  <p>Downloads always return the full dataset and do not accept filters.</p>

  <ul>
    <li>
      <button>JSON</button>
      <button>CSV</button>
      <button>XLSX</button>
    </li>
  </ul>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto 1fr auto;
    column-gap: var(--spacing-m);
    row-gap: var(--spacing-m);
    align-items: center;
    padding: var(--spacing-l) var(--spacing-m);
    background-color: var(--background-secondary);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-m);
    /* max-width: 27rem; */
    width: 100%;

    img {
      width: 2rem;
      height: auto;
    }

    h2 {
      font-size: var(--font-size-m);
    }

    p {
      grid-column: 2;
      text-wrap: balance;
    }

    ul {
      grid-column: 1/-1;
      display: flex;
      flex-direction: column;
      gap: var(--spacing-s);

      li {
        display: grid;
        list-style: none;
        gap: var(--spacing-s);

        button {
          padding: var(--spacing-xs);
          width: 100%;
          border: none;
          border-radius: var(--border-radius-m);
          max-width: 15rem;
          margin: 0 auto;
          font-weight: bold;
          cursor: pointer;

          &:first-of-type {
            background-color: var(--primary);
          }
        }

        @media (width > 768px) {
          grid-template-columns: 1fr 1fr 1fr;
        }
      }
    }
  }
</style>

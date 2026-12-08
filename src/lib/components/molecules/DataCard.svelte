<script>
  import Document from "$lib/assets/images/Document.svg"
</script>

<section>
  <img src={Document} alt="Document svg" />

  <h2>Data & API</h2>

  <p>
    Access the kumasi measurement dataset and use the public API for research,
    analysis and integration.
  </p>

  <button>Request API</button>
</section>

<style>
  section {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto 1fr auto;
    align-items: center;
    column-gap: var(--spacing-m);
    row-gap: var(--spacing-s);
    padding: var(--spacing-l) var(--spacing-m);
    background-color: var(--background-secondary);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-m);
    /* max-width: 30rem; */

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

    button {
      padding: var(--spacing-xs);
      width: 100%;
      border: none;
      border-radius: var(--border-radius-m);
      max-width: 15rem;
      margin: 0 auto;
      color: var(--text-primary);
      font-weight: bold;
      cursor: pointer;
      background-color: var(--primary);
      grid-column: 1 / 3;

      /* &:hover {
        background-color: hsl(205 100% 20%);
      } */
    }
  }
</style>

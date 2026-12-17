<script>
  import { page } from "$app/state"

  const tabs = [
    {
      id: "map",
      label: "Map",
    },
    {
      id: "table",
      label: "Table",
    },
  ]
</script>

<nav>
  <ul>
    {#each tabs as tab}
      {@const href = `/${page.params.city}/${tab.id}`}
      {@const active = page.url.pathname === href}
      <li>
        <a {href} class:active>
          {tab.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>

<style>
  nav {
    width: 100%;
    max-width: 16rem;
    margin: 0 auto;
    padding: var(--spacing-xs);
    background-color: var(--background-viewtoggle);
    border-radius: var(--border-radius-m);
    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      list-style: none;

      li {
        text-align: center;
        a {
          display: block;
          position: relative;
          width: 100%;
          padding-block: var(--spacing-2xs);
          text-align: center;
          margin-inline: auto;
          font-size: var(--font-size-m);
          color: var(--text-light);
          border-radius: var(--border-radius-s);
          z-index: 1;

          @media (min-width: 700px) {
            font-size: var(--font-size-s);
          }

          &:hover, &:focus-visible {
            anchor-name: --viewtoggle-link;
          }

          &.active::after  {
            content: '';
            position: absolute;
            inset: 0 0.75rem;
            z-index: -1;
            background-color: var(--primary);
            border-radius: var(--border-radius-s);
          }
        }
      }
    }

    &:not(:has(a:hover, a:focus-visible))::before {
      display: none;
    }

    &::before {
      content: "";
      position: fixed;
      position-anchor: --viewtoggle-link;
      inset: anchor(inside);
      margin-inline: 0.75rem;
      background-color: var(--background-viewtoggle-hover);
      border-radius: var(--border-radius-s);
      transition: inset 0.3s ease;
      pointer-events: none;
    }
  }
</style>

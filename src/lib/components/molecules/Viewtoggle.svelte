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
    background-color: hsl(220 70% 6%);
    /* border: 1px solid hsl(220 30% 45%); */
    border-radius: var(--border-radius-m);
    ul {
      display: grid;
      grid-template-columns: 1fr 1fr;
      list-style: none;

      li {
        text-align: center;
        a {
          display: block;
          width: 80%;
          padding-block: var(--spacing-2xs);
          text-align: center;
          margin-inline: auto;
          font-size: var(--font-size-m);
          color: var(--text-light);
          border-radius: var(--border-radius-s);

          &:hover {
            background-color: hsl(220 40% 30%);
          }

          &.active {
            background-color: var(--primary);
          }
        }
      }
    }
  }
</style>

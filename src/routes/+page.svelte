<script>
  import Picture from "$lib/components/atoms/Picture.svelte";
  import Scale from "$lib/assets/icons/Scale.svelte";
  import Map from "$lib/assets/icons/Map.svelte";
  import Graph from "$lib/assets/icons/Graph.svelte";
  import ChevronRight from "$lib/assets/icons/ChevronRight.svelte"; 

  import TubeAvif from "$lib/assets/tubephoto.avif";
  import TubeWebp from "$lib/assets/tubephoto.webp";
  import TubePng from "$lib/assets/tubephoto.png";

  let { data } = $props();
  let cities = data.cities;
</script>

<main>
  <section>
    <article class="what">
      <div class="content">
        <h2>What does this site show?</h2>
        <p>This platform helps residents, researchers, and policymakers understand air quality through reliable street-level measurements and clear insights.</p>
      </div>
      <Picture
        class="tubeguy"
        avif={TubeAvif}
        webp={TubeWebp}
        png={TubePng}
        alt="African guy installing a measurement tube"
        width="230"
        height="80"
        loading="eager"
        fetchpriority="high"
      />
    </article>

    <article class="how">
      <h2>How to use it</h2>
      <div>
        <ul class="icons">
          <li><Map color="#ffffff" size="1.9rem" /></li>
          <li><Scale color="#ffffff" size="2.5rem" /></li>
          <li><Graph color="#ffffff" size="1.7rem" /></li>  
        </ul>
        <ul class="texts">
          <li>
            <h3>Explore the map</h3>
            <p>See air quality across the cities.</p>
          </li>
          <li>
            <h3>Compare locations</h3>
            <p>Find cleaner and more polluted areas.</p>
          </li>
          <li>
            <h3>Read the air quality index</h3>
            <p>Understand levels and take action.</p>
          </li>
        </ul>
      </div>
    </article>
  </section>

  <section class="city">
    <h2>Select the city you want info from</h2>
    <ul>
      {#each cities as city}
        <li>
          <a href="/{city.slug}/map">
            <div>
              <h3>{city.name}</h3>
              <p>Africa</p>
            </div>
            <ChevronRight color="var(--text-primary)" size="2rem" />
          </a>
        </li>
      {/each}
    </ul>
  </section>
</main>

<style>
  main {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-l, 2rem);
    margin: 0 auto;
    padding: var(--spacing-xl, 3rem);
    max-width: 1200px;

    :global(Picture) {
      display: none;

      @media (min-width:1000px) {
        display: flex;
        grid-column: 2;
        

        :global(img) {
          width: 100%;
          max-width: 25rem;
          height: 100%;
          aspect-ratio: 1/1;
          max-height: 25rem;
          object-fit: cover;
          border-radius: var(--border-radius-m);
        }
      }
    }

    h2, h3 {
      font-weight: 600;
    }

    section.city {
      margin-block: var(--spacing-2xl);

      h2 {
        margin-block: var(--spacing-m);
      }

      ul {  
        display: flex;
        flex-direction: column;
        gap: var(--spacing-xl);

        @media (min-width: 789px) {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        a {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-s);
          background-color: var(--background-secondary);
          border: 2px solid var(--border-color);
          border-radius: var(--border-radius-m);
          color: var(--text-primary);
          transition: all 0.3s ease;

          &:hover, &:focus-visible {
            background-color: var(--primary);
            border: 2px solid var(--text-light);
            color: var(--text-light);
          }
        }
      }
    }
  }

  ul {
    list-style: none;
  }

  article {
    display: flex;
    flex-direction: column;
    padding: var(--spacing-l, 1.5rem);
    background-color: var(--background-secondary, #f9f9f9);
    border-radius: var(--border-radius-m, 8px);
    border: 2px solid var(--border-color, #e0e0e0);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);

    @media (min-width: 1000px) {
      &.what {
        all: unset;
        display: flex;
        justify-content: space-between;
        align-items: center;

        .content {
          grid-column: 1;
          display: flex;
          flex-direction: column;
          gap: var(--spacing-s, 0.75rem);
          max-width: 34rem;

          h2 {
            font-size: var(--font-size-xl);
          }

          p {
            font-size: var(--font-size-m)
          }
        }

        :global(.tubeguy) {
          grid-column: 2;
          grid-row: 1 / -1;
          justify-self: end;
        }
      }

      &.how {
        all: unset;

        h2 {
          margin-block: var(--spacing-m);
        }
      }
    }

    &:nth-of-type(2) {
      gap: var(--spacing-2xl, 3rem);
      margin-top: var(--spacing-2xl, 3rem);

      div {
        display: flex;
        gap: var(--spacing-l, 1.5rem);

        @media (min-width: 1000px) {
          flex-direction: column;
        }
      }

      ul {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-l, 1.5rem);

        @media (min-width: 1000px) {
          flex-direction: row;
        }
      }
      
      ul.icons {
        justify-content: space-between;
        background: linear-gradient(var(--primary, #0070f3), var(--primary, #0070f3)) center / 3px 100% no-repeat;

        @media (min-width: 1000px) {
          background: linear-gradient(var(--primary, #0070f3), var(--primary, #0070f3)) center / 100% 3px no-repeat;
        }

        li {
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: var(--primary, #0070f3);
          width: 3rem;
          height: 3rem;
          border-radius: var(--border-radius-l, 12px);

          @media (min-width: 1000px) {
            width: 20rem;
          }
        }
      }

      ul.texts {
        justify-content: space-around;
        gap: 8%;
        text-align: center;
      }
    }
  }
</style>
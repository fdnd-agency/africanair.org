<script>
  import { enhance } from "$app/forms"

</script>

<main>
  <section>
    <h1>Request an API key</h1>

    <p>Enter your email and we'll send you a verification code.</p>

    <form method="POST" use:enhance>
      <label>
        Email address
        <input
          type="email"
          name="email"
          placeholder="E-mail address"
          required
          autocomplete="email"
        />
      </label>

      <button>Send verification code</button>
    </form>

    <p>You'll receive a 6-digit code by email within a few seconds.</p>
  </section>
</main>

<style>
  main {
    display: grid;
    min-height: 75dvh;
    max-width: 64ch;
    place-items: center;

    section {
      display: flex;
      position: relative;
      flex-direction: column;
      background-color: var(--background-secondary);
      width: 100%;
      max-width: 22rem;
      border: 1.5px solid var(--border-color);
      padding: var(--spacing-xl) var(--spacing-l);
      border-radius: var(--border-radius-m);
      h1 {
        text-wrap: balance;
        text-align: center;
        margin-block-end: 1rem;
      }

      p {
        text-wrap: balance;
        text-align: center;
        color: var(--text-secondary);
      }

      form {
        display: grid;
        grid-template-columns: 1fr auto;
        width: 100%;
        max-width: 20rem;
        margin-block-start: 1rem;
        margin-block-end: 1rem;
        label {
          display: flex;
          flex-direction: column;
          text-align: left;
          gap: .3rem;

          input {
            border: none;
            border-radius: var(--border-radius-l);
            padding: 0.5rem;
            border: 1px solid var(--border-color);
            background-color: var(--background-primary);
            min-height: 2.5rem;

          }
        }

        button {
          margin-block-start: 1rem;
          padding-inline: var(--spacing-xl);
          border: none;
          border-radius: var(--border-radius-l);
          color: var(--text-inverse);
          background-color: var(--primary);
          margin-block-end: 1rem;
          padding: 0.5rem;
          width: 100%;
          max-width: 20rem;
          min-height: 2.5rem;
          grid-column: -3 / -1;
          cursor: pointer;

          &:hover {
            background-color: hsl(205 100% 30%);
          }
        }
      }
    }
  }
</style>

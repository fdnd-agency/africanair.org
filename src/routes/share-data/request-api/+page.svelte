<script>
    
</script>

<main>
  <section>
    <h1>Request an API key</h1>

    <p>Enter your email and we'll send you a verification code.</p>

    <label>

      <input
        type="email"
        name="email"
        placeholder="E-mail address"
        required
        autocomplete="email"
      />
    </label>

    <button>Send verification code</button>

    <p>You'll receive a 6-digit code by email within a few seconds.</p>

  </section>
</main>

<style>
  main {
    display: grid;
    min-height: 75dhv;
    max-width: 64ch;
    place-items: center;

    section {
        display: flex;
        position: relative;
        flex-direction: column;
        align-items: center;
        background-color: var(--background-secondary);
        width: 100%;
        max-width: 22rem;
        border: 1.5px solid var(--border-color);
    }
  }
</style>

<template>
  <p>The laptop and tools I use to build web and mobile apps.</p>

  <section>
    <h2>Hardware</h2>
    <ul>
      <li>Acer Nitro AN515-43 running Windows</li>
      <li>AMD Ryzen 5 3550H, 16 GB of RAM and two 256 GB SSDs</li>
      <li>Radeon RX 560X (4 GB) and integrated Radeon Vega 8 graphics</li>
    </ul>
  </section>

  <section>
    <h2>Editors and terminal</h2>
    <ul>
      <li>Visual Studio Code, IntelliJ IDEA, Cursor, Antigravity and Orca</li>
      <li>herdr for managing AI coding subagents in the terminal</li>
      <li>Oh My Posh for my shell prompt</li>
      <li>Default fonts and themes in my editors</li>
    </ul>
  </section>

  <section>
    <h2>AI</h2>
    <ul>
      <li>Claude Code, Codex, Antigravity and Grok</li>
    </ul>
  </section>

  <section>
    <h2>Development</h2>
    <ul>
      <li>Git, GitHub, GitHub CLI and GitLab</li>
      <li>Docker Desktop</li>
      <li>Java, TypeScript, JavaScript, Python and Solidity</li>
    </ul>
  </section>
</template>

<style scoped>
ul {
  margin: 0;
  padding-left: 1.25em;
}

li + li {
  margin-top: 0.5em;
}

li::marker {
  color: light-dark(#717171, #898989);
}
</style>

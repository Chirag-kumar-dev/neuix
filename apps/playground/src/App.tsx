import { neuixAiPackage } from '@neuix/ai';
import { Button } from '@neuix/core';
import { neuixResiliencePackage } from '@neuix/resilience';
import { neuixColors } from '@neuix/tokens';

function App() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ marginBottom: '1rem' }}>Playground</h1>
      <p style={{ color: neuixColors.secondaryBg, marginBottom: '1.5rem' }}>
        {neuixAiPackage} · {neuixResiliencePackage}
      </p>
      <Button variant="primary">Hello from @neuix/core</Button>
    </main>
  );
}

export default App;

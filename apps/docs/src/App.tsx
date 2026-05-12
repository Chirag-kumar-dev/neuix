import { neuixAiPackage } from '@neuix/ai';
import { neuixBehavioralPackage } from '@neuix/behavioral';
import { neuixCompliancePackage } from '@neuix/compliance';
import { Button } from '@neuix/core';
import { neuixObservabilityPackage } from '@neuix/observability';
import { neuixResiliencePackage } from '@neuix/resilience';
import { neuixSecurityPackage } from '@neuix/security';
import { neuixColors } from '@neuix/tokens';

const packages = [
  neuixAiPackage,
  neuixBehavioralPackage,
  neuixCompliancePackage,
  neuixObservabilityPackage,
  neuixResiliencePackage,
  neuixSecurityPackage,
];

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Neuix docs</h1>
      <p style={{ marginBottom: '2rem', color: neuixColors.secondaryBg }}>
        Workspace packages: {packages.join(', ')}
      </p>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.875rem', marginBottom: '1rem' }}>Button (core)</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>
    </div>
  );
}

export default App;

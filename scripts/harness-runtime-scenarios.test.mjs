import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { runRuntimeScenarios } from './harness-runtime-scenarios.mjs';

// The RC3 headless overlay injects headlessStartup into sandbox-policy. A
// custom scenario driver replaces only headless-runner; removing startup
// strands fs, subagents, and AgentTeams in Cordis pending state.
test('custom scenario drivers keep the headless startup service mounted', async t => {
    const report = mkdtempSync(join(tmpdir(), 'agentteams-fixture-composition-'));
    t.after(() => rmSync(report, { recursive: true, force: true }));
    const runtime = join(report, 'runtime');
    mkdirSync(join(runtime, 'node_modules/@nanmicoder/dsh-agent-teams'), { recursive: true });
    for (const scenario of ['captain-idle-wakeup', 'progressive-entry', 'web-approval', 'protocol-compatibility', 'stability']) {
        await runRuntimeScenarios({ report, runtime, selectedScenarios: [scenario],
            environment: () => ({}), command: async () => ({ code: 1, signal: null, timedOut: false, stdout: '', stderr: '' }) });
        const patch = readFileSync(join(report, scenario, 'home/profiles/headless/cordis.patch.yml'), 'utf8');
        assert.doesNotMatch(patch, /- id: headless-startup\s+disabled: true/, scenario);
        assert.match(patch, /- id: headless-runner\s+disabled: true/, scenario);
    }
});

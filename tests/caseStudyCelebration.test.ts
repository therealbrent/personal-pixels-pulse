import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { celebrationParticleCount, celebrationChord, CELEBRATION_DURATION_MS } from '../src/lib/caseStudyCelebration';

describe('restrained case-study celebrations', () => {
  it('keeps reduced-motion openings free of moving confetti', () => {
    assert.equal(celebrationParticleCount(1280, true), 0);
    assert.equal(celebrationParticleCount(390, true), 0);
  });
  it('uses fewer particles on mobile and clears the brief burst', () => {
    assert.equal(celebrationParticleCount(390, false), 14);
    assert.equal(celebrationParticleCount(1280, false), 24);
    assert.equal(CELEBRATION_DURATION_MS, 1600);
  });
  it('preserves a distinct three-note sound for each of the six projects', () => {
    const sounds = Array.from({ length: 6 }, (_, index) => celebrationChord(index));
    assert.equal(new Set(sounds.map(sound => sound.join(','))).size, 6);
    assert.ok(sounds.every(sound => sound.length === 3));
    assert.deepEqual(celebrationChord(6), celebrationChord(0));
  });
});

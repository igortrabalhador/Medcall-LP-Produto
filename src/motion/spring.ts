/**
 * Critically damped spring (damping ratio = 1.0).
 * Retargets smoothly from its current live value so interactive motion stays interruptible.
 */
export class Spring {
  x: number;
  v = 0;
  t: number;
  private k: number;
  private c: number;

  constructor(value: number, stiffness = 180) {
    this.x = value;
    this.t = value;
    this.k = stiffness;
    this.c = 2 * Math.sqrt(stiffness);
  }

  step(dt: number) {
    const a = -this.k * (this.x - this.t) - this.c * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
  }

  get rest() {
    return Math.abs(this.x - this.t) < 0.04 && Math.abs(this.v) < 0.04;
  }
}

export function animateSprings(springs: Spring[], render: () => void) {
  let raf = 0;
  let last = 0;

  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    for (const s of springs) s.step(dt);
    render();
    if (springs.every((s) => s.rest)) {
      for (const s of springs) {
        s.x = s.t;
        s.v = 0;
      }
      render();
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  kick.cancel = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  return kick;
}

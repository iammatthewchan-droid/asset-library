'use strict';

(() => {
  const columns = 60;
  const rows = 34;
  const viscosity = .0018;
  const maxOffset = .062;
  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

  function makeFlowField(outdoors) {
    let field = new Float32Array(columns * rows * 2);
    let next = new Float32Array(field.length);
    const vortices = [];
    const pulses = [];
    let aspect = 1;

    function velocityAt(x, y, result, skip = null) {
      let vx = 0;
      let vy = 0;
      for (const vortex of vortices) {
        if (vortex === skip) continue;
        const dx = x - vortex.x;
        const dy = y - vortex.y;
        const radiusSquared = dx * dx + dy * dy;
        const turn = vortex.circulation * Math.exp(-radiusSquared * 14) / (vortex.core + radiusSquared);
        vx -= dy * turn;
        vy += dx * turn;
      }
      for (const pulse of pulses) {
        const dx = x - pulse.x;
        const dy = y - pulse.y;
        const radius = Math.hypot(dx, dy);
        const wave = (radius - .39 * pulse.age) / .069;
        const speed = .31 * Math.exp(-wave * wave - pulse.age * 4) / (radius + .03);
        vx += dx * speed;
        vy += dy * speed;
      }
      result[0] = clamp(vx, .65);
      result[1] = clamp(vy, .65);
    }

    const velocity = new Float32Array(2);
    function step(dt) {
      // Finite-core vortices carry one another. Viscosity widens the core
      // and the circulation drops as the wake mixes back into the room.
      for (const vortex of vortices) {
        velocityAt(vortex.x, vortex.y, velocity, vortex);
        vortex.dx = velocity[0];
        vortex.dy = velocity[1];
      }
      for (const vortex of vortices) {
        vortex.x += vortex.dx * dt;
        vortex.y += (vortex.dy - .032) * dt;
        vortex.core += 4 * viscosity * dt;
        vortex.strength *= Math.exp(-dt * (outdoors ? 1.65 : 1.9));
        vortex.age += dt;
        const ramp = outdoors ? Math.min(1, vortex.age / .09) : 1;
        vortex.circulation = vortex.strength * ramp * ramp * (3 - 2 * ramp);
      }
      for (let i = vortices.length - 1; i >= 0; i--) {
        if (Math.abs(vortices[i].strength) < .00065) vortices.splice(i, 1);
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].age += dt;
        if (pulses[i].age > .95) pulses.splice(i, 1);
      }

      const recovery = Math.exp(-dt * 2.4);
      let amplitude = 0;
      for (let row = 0; row < rows; row++) {
        const y = row / (rows - 1);
        for (let col = 0; col < columns; col++) {
          const u = col / (columns - 1);
          const x = u * aspect;
          velocityAt(x, y, velocity);
          // Backtrace through the velocity field to advect the displacement.
          const sx = Math.max(0, Math.min(columns - 1, (x - velocity[0] * dt) / aspect * (columns - 1)));
          const sy = Math.max(0, Math.min(rows - 1, (y - velocity[1] * dt) * (rows - 1)));
          const left = Math.floor(sx), top = Math.floor(sy);
          const right = Math.min(columns - 1, left + 1), bottom = Math.min(rows - 1, top + 1);
          const fx = sx - left, fy = sy - top;
          const k = (row * columns + col) * 2;
          const i00 = (top * columns + left) * 2, i10 = (top * columns + right) * 2;
          const i01 = (bottom * columns + left) * 2, i11 = (bottom * columns + right) * 2;
          const boundary = Math.min(1, u * 15, (1 - u) * 15, y * 15, (1 - y) * 15);
          for (let axis = 0; axis < 2; axis++) {
            const upper = field[i00 + axis] * (1 - fx) + field[i10 + axis] * fx;
            const lower = field[i01 + axis] * (1 - fx) + field[i11 + axis] * fx;
            const advected = upper * (1 - fy) + lower * fy;
            next[k + axis] = clamp((advected * recovery + velocity[axis] * dt) * boundary, maxOffset);
            amplitude = Math.max(amplitude, Math.abs(next[k + axis]));
          }
        }
      }
      [field, next] = [next, field];
      return amplitude;
    }

    return {
      wake(x, y, dx, dy, strength) {
        const length = Math.hypot(dx, dy);
        if (length < .0001) return;
        const across = outdoors ? .053 : .039;
        const strengthAtSpeed = strength * Math.min(1, .48 + length * 22);
        for (const side of [-1, 1]) {
          vortices.push({
            x: x - dy / length * across * side,
            y: y + dx / length * across * side,
            core: outdoors ? .006 : .0034,
            strength: strengthAtSpeed * side,
            circulation: outdoors ? 0 : strengthAtSpeed * side,
            age: 0,
          });
        }
        if (vortices.length > 22) vortices.splice(0, vortices.length - 22);
      },
      tap(x, y) {
        if (!outdoors) {
          pulses.push({ x, y, age: 0 });
          if (pulses.length > 4) pulses.shift();
        }
        this.wake(x, y, 1, 0, .017);
      },
      reset(nextAspect = aspect) {
        aspect = nextAspect;
        vortices.length = pulses.length = 0;
        field.fill(0);
      },
      step,
      pack(pixels) {
        for (let i = 0; i < field.length; i += 2) {
          const target = i * 2;
          pixels[target] = 128 + Math.round(field[i] * 127 / maxOffset);
          pixels[target + 1] = 128 + Math.round(field[i + 1] * 127 / maxOffset);
        }
      }
    };
  }

  // The destination supplies its own smoke pixels. Only the original flow field
  // and pointer force rules are shared with the website.
  window.createDSSmokeReaction = (element, outdoors = false) => {
    const field = makeFlowField(outdoors);
    const data = new Uint8Array(columns * rows * 4);
    let width = 0, height = 0;
    let enabled = false;
    let lastForceTime = 0;
    let previousTime = 0;
    let previousPoint = null;

    function reset() {
      field.reset();
      delete element.dataset.smokeReaction;
      previousPoint = null;
      lastForceTime = previousTime = 0;
    }

    function coordinate(event) {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height || event.clientX < bounds.left || event.clientX > bounds.right) return null;
      const localY = (event.clientY - bounds.top) / bounds.height;
      if (outdoors && localY < -.12) return null;
      if (element.clientWidth !== width || element.clientHeight !== height) {
        width = element.clientWidth;
        height = element.clientHeight;
        field.reset(width / height);
        previousPoint = null;
      }
      return {
        x: (event.clientX - bounds.left) * width / bounds.width / height,
        // Project movement above the fog onto its leading wisps and keep the plume at floor level.
        y: Math.min(.90, Math.max(outdoors ? .52 : .48 + .12 * event.clientY / innerHeight, localY)),
      };
    }

    function wakeUp() {
      lastForceTime = performance.now();
      if (!previousTime) previousTime = lastForceTime;
      element.dataset.smokeReaction = 'active';
    }

    function onMove(event) {
      if (!event.isPrimary || !enabled) return;
      const now = performance.now();
      const pressing = event.buttons > 0 || event.pointerType === 'touch';
      if (previousPoint && now - previousPoint.time < 24) return;
      const point = coordinate(event);
      const before = previousPoint;
      if (!point) {
        if (outdoors) previousPoint = null;
        return;
      }
      if (!before || now - before.time > 180) {
        previousPoint = { ...point, time: now };
        return;
      }
      const dx = point.x - before.x, dy = point.y - before.y;
      if (Math.hypot(dx, dy) < .007) return;
      previousPoint = { ...point, time: now };
      const samples = Math.min(4, Math.ceil(Math.hypot(dx, dy) / .08));
      const strength = pressing ? .050 : .038;
      for (let i = 1; i <= samples; i++) {
        const t = i / samples;
        field.wake(before.x + dx * t, before.y + dy * t, dx, dy, strength / Math.sqrt(samples));
      }
      wakeUp();
    }
    function onDown(event) {
      if (!enabled || !event.isPrimary || event.button !== 0 || event.target.closest?.('a, button, input, select, textarea, label')) return;
      const p = coordinate(event);
      if (!p) return;
      previousPoint = { ...p, time: performance.now() };
      field.tap(p.x, p.y);
      wakeUp();
    }
    function forgetPointer() { previousPoint = null; }

    window.addEventListener('pointermove', onMove, {passive: true});
    window.addEventListener('pointerdown', onDown, {passive: true});
    window.addEventListener('pointerup', forgetPointer, {passive: true});
    window.addEventListener('pointercancel', forgetPointer, {passive: true});
    window.addEventListener('blur', forgetPointer);

    return {
      columns, rows, maxOffset, pointerGain: outdoors ? 3.1 : 3.6,
      setEnabled(next) {
        if (next === enabled) return;
        enabled = next;
        if (!enabled) reset();
      },
      sample(time) {
        if (!enabled || !lastForceTime) return null;
        if (time - lastForceTime > 4800) {
          reset();
          return null;
        }
        const dt = Math.max(0, Math.min(.035, (time - previousTime) / 1000));
        previousTime = time;
        const amplitude = field.step(dt);
        if (time - lastForceTime > 650 && amplitude < .0007) {
          reset();
          return null;
        }
        field.pack(data);
        return data;
      },
      disconnect() {
        reset();
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', forgetPointer);
        window.removeEventListener('pointercancel', forgetPointer);
        window.removeEventListener('blur', forgetPointer);
      },
    };
  };
})();

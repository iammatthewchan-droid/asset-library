(() => {
  'use strict';
  const mounted = new WeakSet();
  function mount() {
    for (const element of document.querySelectorAll('.hearth-signature-smoke[data-smoke-image]')) {
      if (mounted.has(element)) continue;
      mounted.add(element);
      start(element);
    }
  }
  document.addEventListener('DOMContentLoaded', mount, { once: true });
  document.addEventListener('ds-seasonal-smoke-mounted', mount);
  if (document.readyState !== 'loading') mount();

  function start(element) {
    if (!window.createDSSmokeReaction) return;
    const foreground = document.documentElement.dataset.libraryBoot === 'home';
    const reaction = window.createDSSmokeReaction(element, foreground);
    const {columns,rows,maxOffset,pointerGain} = reaction;
    function makeRenderer(canvas) {
      const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, premultipliedAlpha: false });
      if (!gl) return null;
      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
        return shader;
      }
      const vertex = compile(gl.VERTEX_SHADER, `
        attribute vec2 point;
        varying vec2 uv;
        void main() {
          uv = vec2(point.x * .5 + .5, .5 - point.y * .5);
          gl_Position = vec4(point, 0., 1.);
        }`);
      const fragment = compile(gl.FRAGMENT_SHADER, `
        precision mediump float;
        uniform sampler2D smoke;
        uniform sampler2D motion;
        uniform vec4 fit;
        uniform vec2 displacement;
        uniform float phase;
        uniform float removeFloor;
        varying vec2 uv;
        vec4 plume(vec2 point, float progress, float travelRange) {
          float travel = -.14 + travelRange * progress;
          vec2 source = point - vec2(travel, 0.);
          float ripple = .012 * sin(source.x * 7. + source.y * 3. - progress * 12.56637);
          vec2 position = (source + vec2(0., ripple) - fit.xy) / fit.zw;
          if (any(lessThan(position, vec2(0.))) || any(greaterThan(position, vec2(1.)))) {
            return vec4(0.);
          }
          vec4 color = texture2D(smoke, position);
          // Preserve the signature's original color and contour above its photographed floor.
          color.a *= 1. - removeFloor * smoothstep(.76, .89, position.y);
          float edge = smoothstep(0., .06, source.x) * (1. - smoothstep(.92, 1., source.x));
          if (removeFloor > .5) {
            // Stagger the feather through the height of the plume so both passes overlap organically.
            float bend = .025 * sin(position.y * 19. - progress * 6.28318)
                       + .012 * sin(position.y * 41. + progress * 6.28318);
            float feather = .18 + bend;
            edge = smoothstep(0., feather, position.x)
                 * (1. - smoothstep(1. - feather, 1., position.x));
          }
          color.a *= edge;
          return vec4(color.rgb * color.a, color.a);
        }
        void main() {
          vec2 velocity = (texture2D(motion, uv).rg * 255. - 128.) / 127.;
          vec2 point = uv - velocity * displacement;
          float weight = smoothstep(0., 1., 1. - abs(2. * phase - 1.));
          float travelRange = .44;
          vec4 first = plume(point, phase, travelRange);
          vec4 second = plume(point, fract(phase + .5), travelRange);
          vec4 color = mix(second, first, weight);
          if (removeFloor > .5) {
            // Keep a small amount of steady light on the snow beneath the moving texture.
            vec2 spread = vec2(.10, 0.);
            vec4 groundLight = .50 * plume(uv, .5, travelRange)
              + .25 * plume(uv - spread, .5, travelRange)
              + .25 * plume(uv + spread, .5, travelRange);
            color = mix(groundLight, color, .74);
            // Keep the density in the wisps and roll off the brightest parts of the plume.
            vec4 transmission = 1. - color;
            color = 1. - transmission * transmission * transmission;
            float peak = max(color.r, max(color.g, color.b));
            color.rgb /= 1. + .80 * peak * peak;
          }
          // A passing pointer thins the same moving plume locally and exposes the floor.
          color *= 1. - mix(.40, .12, removeFloor) * smoothstep(.16, .86, length(velocity));
          gl_FragColor = vec4(color.rgb / max(color.a, .0001), color.a);
        }`);
      const program = gl.createProgram();
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      const quad = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      const point = gl.getAttribLocation(program, 'point');
      gl.enableVertexAttribArray(point);
      gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);

      function makeTexture(unit, name) {
        gl.activeTexture(unit);
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        for (const parameter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) {
          gl.texParameteri(gl.TEXTURE_2D, parameter, gl.LINEAR);
        }
        for (const parameter of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) {
          gl.texParameteri(gl.TEXTURE_2D, parameter, gl.CLAMP_TO_EDGE);
        }
        gl.uniform1i(gl.getUniformLocation(program, name), unit - gl.TEXTURE0);
        return texture;
      }
      const film = makeTexture(gl.TEXTURE0, 'smoke');
      const motion = makeTexture(gl.TEXTURE1, 'motion');
      const pixels = new Uint8Array(columns * rows * 4);
      pixels.fill(128);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, columns, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
      const fit = gl.getUniformLocation(program, 'fit');
      const displacement = gl.getUniformLocation(program, 'displacement');
      const travelPhase = gl.getUniformLocation(program, 'phase');
      gl.uniform1f(gl.getUniformLocation(program, 'removeFloor'), foreground ? 1 : 0);
      let displaced = false;

      return {
        resize(width, height, image) {
          const pixelRatio = Math.min(devicePixelRatio || 1, 1.5, 1536 / width, 1152 / height);
          canvas.width = Math.round(width * pixelRatio);
          canvas.height = Math.round(height * pixelRatio);
          gl.viewport(0, 0, canvas.width, canvas.height);
          const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
          const w = image.naturalWidth * scale / width;
          const h = image.naturalHeight * scale / height;
          gl.uniform4f(fit, 0, (1 - h) / 2 - (foreground ? .06 * h : 0), w, h);
          const pointerDisplacement = pointerGain * maxOffset;
          gl.uniform2f(displacement, pointerDisplacement * height / width, pointerDisplacement);
        },
        upload(image) {
          gl.activeTexture(gl.TEXTURE0);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        },
        draw(force, phase) {
          if (force || displaced) {
            gl.activeTexture(gl.TEXTURE1);
            gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, columns, rows, gl.RGBA, gl.UNSIGNED_BYTE, force || pixels);
          }
          displaced = Boolean(force);
          gl.uniform1f(travelPhase, phase);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        },
        dispose() {
          gl.deleteTexture(film);
          gl.deleteTexture(motion);
          gl.deleteBuffer(quad);
          gl.deleteProgram(program);
        }
      };
    }


    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const earlyImage = document.getElementById('christmas-smoke-first-paint');
    const image = new Image();
    const canvas = document.createElement('canvas');
    canvas.className = 'hearth-smoke-reaction-canvas';
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
    canvas.hidden = true;
    element.append(canvas);
    let renderer, broken = false, frame = 0, width = 0, height = 0;
    let enabled = false, lastDraw = -Infinity, driftStart = 0;
    let fallbackWakeTimer = 0;
    const travelMs = 24000;

    function clearFallbackWake() {
      clearTimeout(fallbackWakeTimer);
      delete element.dataset.smokeWake;
    }

    function wakeFallback(event) {
      if (!broken || preference.matches || !event.isPrimary) return;
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height || event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top - bounds.height * .12) return;
      const x = 100 * (event.clientX - bounds.left) / bounds.width;
      const y = Math.min(90, Math.max(62, 100 * (event.clientY - bounds.top) / bounds.height));
      element.style.setProperty('--ds-smoke-wake-x', x + '%');
      element.style.setProperty('--ds-smoke-wake-y', y + '%');
      element.dataset.smokeWake = 'active';
      clearTimeout(fallbackWakeTimer);
      fallbackWakeTimer = setTimeout(clearFallbackWake, 320);
    }

    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      canvas.hidden = true;
      delete element.dataset.imageSmokeDrawn;
    }

    function update() {
      enabled = !broken && !preference.matches && !document.hidden;
      if (enabled || preference.matches || document.hidden) clearFallbackWake();
      reaction.setEnabled(enabled);
      if (!enabled) clear();
      else queue();
    }

    function draw(time) {
      frame = requestAnimationFrame(draw);
      if (!element.isConnected || !element.clientWidth || !element.clientHeight) return clear();
      if (time - lastDraw < 31) return;
      lastDraw = time;
      try {
        const pixels = reaction.sample(time);
        if (!renderer) {
          const animation = element.getAnimations?.({subtree:true})
            .find(item => ['hearth-smoke-travel','ds-ground-drift'].includes(item.animationName));
          const phase = animation?.effect?.getComputedTiming().progress ?? .30;
          driftStart = time - phase * travelMs;
          renderer = makeRenderer(canvas);
          if (!renderer) throw Error('No WebGL smoke renderer');
          renderer.upload(image);
        }
        if (width !== element.clientWidth || height !== element.clientHeight) {
          width = element.clientWidth;
          height = element.clientHeight;
          renderer.resize(width,height,image);
        }
        renderer.draw(pixels, ((time - driftStart) % travelMs) / travelMs);
        canvas.hidden = false;
        element.dataset.imageSmokeDrawn = 'true';
      } catch {
        broken = true;
        update();
      }
    }

    function queue() {
      if (enabled && !frame && image.naturalWidth) frame = requestAnimationFrame(draw);
    }
    new ResizeObserver(queue).observe(element);
    canvas.addEventListener('webglcontextlost', event => {event.preventDefault(); broken = true; update()});
    canvas.addEventListener('webglcontextrestored', () => {
      renderer = null;
      width = height = 0;
      broken = false;
      update();
    });
    image.addEventListener('load',queue,{once:true});
    image.addEventListener('error',()=>{broken=true;update()},{once:true});
    image.src = earlyImage?.href ?? element.dataset.smokeImage;
    preference.addEventListener('change',update);
    document.addEventListener('visibilitychange',update);
    if (foreground) {
      window.addEventListener('pointermove',wakeFallback,{passive:true});
      window.addEventListener('pointerdown',wakeFallback,{passive:true});
    }
    update();
  }
})();

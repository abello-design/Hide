"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

/*
 * HOME OPENER — leather that splits into flesh.
 * A pebbled hide, drawn live (WebGL2) and lit by a soft light that follows the cursor.
 * Under it is the raw flesh from the film's title card.
 * - The hide does not react to the cursor. A soft light drifts across it slowly on its own.
 * - Scroll: the opener holds still while the leather tears all the way open down a jagged seam (the title splits HI | DE).
 *   "An Alexander Bello Film" sits on the flesh in the gap; the flesh fills the screen and settles into the Premise
 *   red, then the page moves on. It never closes back.
 * Fallback (no WebGL2, or first paint): a still leather rendered from the same shader.
 */

const POSTER = "/hero/leather.jpg";
const POSTER_TALL = "/hero/leather-tall.jpg";
const FLESH = "/hero/flesh.jpg";
const GROUND = "#3b1517"; // must match the Premise ground

// Scroll story while the opener is pinned (p = 0..1 of the pinned stretch): the tear opens all the way and stays open.
const smooth = (t: number) => t * t * (3 - 2 * t);
function splitAt(p: number) {
  return p < 0.6 ? smooth(p / 0.6) : 1;
}
// After the flesh has settled into the Premise red, the whole opener fades away and the Premise
// (already sitting underneath, see Premise's negative top margin) fades in in its place.
const fadeAt = (p: number) => smooth(Math.min(1, Math.max(0, (p - 0.7) / 0.3)));
// The credit fades in once the gap is wide enough for it (phones need a wider gap).
const cardStart = () => (window.innerWidth < 768 ? 0.4 : 0.26);

// DRAFT COPY — not from the client. Needs Adam's approval before launch.
const DRAFT_SELECTION = ["Official Selection", "Dances with Films", "New York, January 2027"] as const;

function hexToVec(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => (v / 255).toFixed(4)).join(",");
}

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse; uniform float uSplit; uniform float uScale;
uniform sampler2D uCut; uniform sampler2D uFlesh; uniform vec2 uFleshSize;
out vec4 o;

vec2 h2(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
float h1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h1(i),h1(i+vec2(1,0)),f.x), mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vnoise(p); p=p*2.03+vec2(1.7,9.2); a*=.5; } return s; }
vec2 worley(vec2 p){
  vec2 i=floor(p), f=fract(p); float d1=8., d2=8.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
    vec2 g=vec2(x,y); vec2 r=g+h2(i+g)*.85+.075-f; float d=dot(r,r);
    if(d<d1){ d2=d1; d1=d; } else if(d<d2){ d2=d; }
  }
  return sqrt(vec2(d1,d2));
}

// The leather at a (possibly shifted) pixel position.
vec3 leather(vec2 frag, vec2 uv){
  float m = min(uRes.x, uRes.y);
  vec2 q = frag / m;
  vec2 warp = vec2(fbm(q*1.3+3.1), fbm(q*1.3+7.7)) - .5;
  vec2 gp = (q + warp*.22) * uScale;
  vec2 w  = worley(gp);
  vec2 w2 = worley(gp*2.35 + 5.3);
  float crease  = smoothstep(.0, .24, w.y - w.x);
  float crease2 = smoothstep(.0, .3, w2.y - w2.x);
  float dome = 1. - smoothstep(.0, .9, w.x);
  float pores = fbm(gp*4.1);
  float wrinkle = smoothstep(.5,.95, fbm(q*2.6 + warp*2.5));
  float h = crease*(.45+.55*dome)*.7 + crease2*.22 + pores*.1 - wrinkle*.25;
  vec3 n = normalize(vec3(-dFdx(h)*1.25, -dFdy(h)*1.25, 1.));
  vec2 lp = uMouse + vec2(sin(uTime*.11)*.06, cos(uTime*.09)*.05);
  vec3 L = normalize(vec3((lp - uv) * vec2(uRes.x/m, uRes.y/m) * 1.2, 1.1));
  float diff = clamp(dot(n, L), 0., 1.);
  float spec = pow(clamp(dot(reflect(-L,n), vec3(0,0,1)), 0., 1.), 18.) * .16;
  float mott = fbm(q*1.8 + 11.);
  float mott2 = fbm(q*6.5 + 2.);
  vec3 dark = vec3(.17,.10,.075), mid = vec3(.31,.19,.135), lite = vec3(.40,.26,.18);
  vec3 col = mix(dark, mid, smoothstep(.25,.8, mott));
  col = mix(col, lite, dome*crease*.22 + mott2*.08);
  col *= mix(.8, 1., crease) * mix(.9, 1., crease2);
  col *= 1. - wrinkle*.18;
  return col * (.42 + .78*diff) + spec * vec3(.85,.7,.58);
}

vec3 flesh(vec2 uv){
  // cover-fit the title-card flesh, breathing slowly, nudged by the cursor
  float ra = uRes.x/uRes.y, ia = uFleshSize.x/uFleshSize.y;
  vec2 s = ra > ia ? vec2(1., ia/ra) : vec2(ra/ia, 1.);
  float z = 1.06 + sin(uTime*.35)*.012;
  vec2 fuv = (uv - .5) * s / z + .5 + (uMouse - .5) * .015;
  vec3 c = texture(uFlesh, vec2(fuv.x, 1. - fuv.y)).rgb;
  return pow(c, vec3(1.08)) * .92;
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float m = min(uRes.x, uRes.y);

  // The seam: a jagged tear down the middle that opens as you scroll.
  float seamX = .5 + (fbm(vec2(uv.y*5.5, 3.1)) - .5)*.07 + (vnoise(vec2(uv.y*70., 8.)) - .5)*.012;
  float hw = uSplit * .62;                   // hw-width of the opening, in uv
  float d = uv.x - seamX;
  float seamOpen = step(abs(d), hw) * step(.0005, hw);
  // Each leather hw is pulled away from the seam, so the texture travels with it.
  vec2 lf = frag + vec2(sign(d) * -hw * uRes.x, 0.);

  // Touch cuts: from the cut map, with a torn edge.
  float c = texture(uCut, uv).r;
  float edgeN = fbm(frag / m * 22. + 4.);
  float cutV = c * (.65 + .7*edgeN);
  float cut = smoothstep(.42, .5, cutV);

  float open = max(seamOpen, cut);

  // Depth: flesh is shadowed just inside the edge.
  float seamDepth = smoothstep(0., .03, hw - abs(d));
  float cutDepth = smoothstep(.5, .8, cutV);
  float depth = seamOpen > .5 ? seamDepth : cutDepth;
  vec3 F = flesh(uv) * mix(.35, 1., depth);

  // Leather, with a curled lip and cast shadow where it has been cut or torn.
  vec3 Lc = leather(lf, uv);
  float seamLip = (1. - smoothstep(0., .014, abs(d) - hw)) * step(.0005, hw);
  float cutLip = smoothstep(.22, .42, cutV);
  float lip = max(seamLip, cutLip);
  Lc *= mix(1., .55, lip);
  Lc += vec3(.07,.045,.035) * smoothstep(.6, 1., lip);   // the raised edge catches light

  vec3 col = mix(Lc, F, open);

  float vig = smoothstep(1.25, .35, length((uv-.5)*vec2(uRes.x/m, uRes.y/m)));
  col *= mix(.55, 1., vig);
  col = mix(col, vec3(${hexToVec(GROUND)}), smoothstep(.8, 1., uSplit));
  o = vec4(pow(col, vec3(.95)), 1.);
}`;

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
  return s;
}

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.decoding = "async";
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;

    // The title splits with the leather (CSS variables read by the two halves and the credit in the gap).
    const setSplitVar = (v: number) => {
      wrap.style.setProperty("--split", v.toFixed(4));
      const card = Math.min(1, Math.max(0, (v - cardStart()) / 0.16));
      wrap.style.setProperty("--card", card.toFixed(3));
    };
    const progress = () => {
      const r = wrap.getBoundingClientRect();
      const travel = Math.max(1, r.height - window.innerHeight);
      return Math.min(1, Math.max(0, -r.top / travel));
    };
    const scrollSplit = () => splitAt(progress());
    const setFade = () => {
      const f = reduced ? 0 : fadeAt(progress());
      wrap.style.setProperty("--fade", f.toFixed(3));
      if (stageRef.current) stageRef.current.style.pointerEvents = f > 0.98 ? "none" : "";
    };

    const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
    if (!gl) {
      // poster stays; still split the title on scroll
      const onScroll = () => { setSplitVar(reduced ? 0 : scrollSplit()); setFade(); };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
    } catch (err) {
      console.warn("HIDE hero: falling back to poster", err);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uMouse = U("uMouse"), uSplit = U("uSplit"), uScale = U("uScale");
    const uCut = U("uCut"), uFlesh = U("uFlesh"), uFleshSize = U("uFleshSize");

    function makeTex(unit: number) {
      const t = gl!.createTexture();
      gl!.activeTexture(gl!.TEXTURE0 + unit);
      gl!.bindTexture(gl!.TEXTURE_2D, t);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      return t;
    }
    const cutTex = makeTex(0);
    const fleshTex = makeTex(1);
    gl.uniform1i(uCut, 0);
    gl.uniform1i(uFlesh, 1);
    // A dark placeholder until the flesh image arrives.
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([60, 20, 22, 255]));
    gl.uniform2f(uFleshSize, 2, 1);

    // The cut map: a small 2D canvas we draw cuts into and upload every frame.
    const cutCv = document.createElement("canvas");
    const cctx = cutCv.getContext("2d")!;

    let W = 0, H = 0, SW = 0, SH = 0;
    const mouse = { x: 0.55, y: 0.6 }; // fixed light position (the shader drifts it slightly over time)
    let split = 0;
    let raf = 0, running = false, visible = true;
    const t0 = performance.now();

    // Each mark is a short-lived point in the cut: it opens, holds, then closes.
    type Mark = { x: number; y: number; r: number; t: number; life: number };
    let marks: Mark[] = [];
    function renderCuts(now: number) {
      cctx.clearRect(0, 0, SW, SH);
      marks = marks.filter((m) => now - m.t < m.life);
      cctx.globalCompositeOperation = "lighter";
      for (const m of marks) {
        const age = (now - m.t) / m.life;
        // open fast, hold, close
        const k = age < 0.08 ? age / 0.08 : age < 0.55 ? 1 : Math.max(0, 1 - (age - 0.55) / 0.45);
        const r = m.r * (0.6 + 0.4 * Math.min(1, age / 0.08));
        const g = cctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, r);
        g.addColorStop(0, `rgba(255,0,0,${0.9 * k})`);
        g.addColorStop(1, "rgba(255,0,0,0)");
        cctx.fillStyle = g;
        cctx.beginPath(); cctx.arc(m.x, m.y, r, 0, Math.PI * 2); cctx.fill();
      }
      cctx.globalCompositeOperation = "source-over";
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      W = Math.max(1, Math.round(canvas!.clientWidth * dpr));
      H = Math.max(1, Math.round(canvas!.clientHeight * dpr));
      canvas!.width = W; canvas!.height = H;
      gl!.viewport(0, 0, W, H);
      SW = 384; SH = Math.max(96, Math.round(384 * (H / W)));
      cutCv.width = SW; cutCv.height = SH;
      if (reduced) paintStatic();
    }

    function draw(t: number) {
      gl!.activeTexture(gl!.TEXTURE0);
      gl!.bindTexture(gl!.TEXTURE_2D, cutTex);
      gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, true);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, cutCv);
      gl!.uniform2f(uRes, W, H);
      gl!.uniform1f(uTime, t / 1000);
      gl!.uniform2f(uMouse, mouse.x, 1 - mouse.y);
      gl!.uniform1f(uSplit, split);
      gl!.uniform1f(uScale, W / Math.min(W, H) > 1.2 ? 46 : 32);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    function paintStatic() {
      marks = [];
      renderCuts(performance.now());
      draw(0);
    }

    function frame(now: number) {
      if (!alive) return;
      renderCuts(now);
      const f = scrollSplit();
      split += (f - split) * 0.2;
      if (Math.abs(f - split) < 0.0005) split = f;
      setSplitVar(split);
      setFade();
      draw(now - t0);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    }
    function stop() { running = false; cancelAnimationFrame(raf); }

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); else stop(); });
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    const onScrollReduced = () => { if (reduced) setSplitVar(0); };
    window.addEventListener("scroll", onScrollReduced, { passive: true });

    loadImg(FLESH).then((img) => {
      if (!alive) return;
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fleshTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform2f(uFleshSize, img.width, img.height);
      if (reduced) paintStatic();
    }).catch(() => { /* placeholder colour stays */ });

    if (reduced) { paintStatic(); setReady(true); }
    else { draw(0); setReady(true); io.observe(wrap); start(); }

    return () => {
      alive = false;
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScrollReduced);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteTexture(cutTex);
      gl.deleteTexture(fleshTex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  // The title halves follow the leather halves as the seam opens (0.62 of the width at full split).
  const halfStyle = (dir: -1 | 1) => ({
    display: "inline-block",
    transform: `translateX(calc(${dir} * var(--split, 0) * 62vw))`,
  });

  return (
    <section id="hero" ref={wrapRef} className="relative w-full h-[240svh] motion-reduce:h-auto select-none pointer-events-none">
      <div ref={stageRef} className="sticky top-0 w-full h-[100svh] min-h-[560px] overflow-hidden bg-[#2a1913] pointer-events-auto" style={{ opacity: "calc(1 - var(--fade, 0))" }}>
      <picture>
        <source media="(orientation: portrait)" srcSet={POSTER_TALL} />
        <img
          src={POSTER}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
        />
      </picture>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full touch-pan-y" />

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6">
        <h1
          className="font-display font-normal leading-none text-[#fef2ed] whitespace-nowrap"
          style={{
            fontSize: "clamp(5.5rem, 21vw, 19rem)",
            letterSpacing: "0.06em",
            textShadow: "0 2px 0 rgba(20,8,6,0.55), 0 -1px 0 rgba(255,236,226,0.12), 0 10px 40px rgba(16,8,6,0.45)",
            animation: "hideTitleIn 1.6s cubic-bezier(0.23,1,0.32,1) both",
          }}
          aria-label="HIDE"
        >
          <span aria-hidden="true" style={halfStyle(-1)}>HI</span>
          <span aria-hidden="true" style={halfStyle(1)}>DE</span>
        </h1>
        <p className="mt-5 md:mt-7 font-body text-[11px] md:text-xs tracking-[0.42em] uppercase text-[#fef2ed]/85" style={{ animation: "hideFade 1.2s 0.6s both" }}>
          <span className="block" style={{ opacity: "calc(1 - var(--split, 0) * 6)" }}>A film by Alexander Bello</span>
        </p>
      </div>

      {/* The credit, on the flesh in the gap. Clipped to the opening so the leather edges uncover it.
          Wording from the film's end credits. */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none px-6"
        style={{
          clipPath: "inset(0 calc(50% - var(--split, 0) * 62vw + 0.5vw))",
          // the credit clears out early in the fade, so it never sits on top of the Premise headline
          opacity: "calc(var(--card, 0) * (1 - var(--fade, 0) * 2.5))",
        }}
      >
        <p className="text-center text-[#fef2ed]" style={{ textShadow: "0 2px 18px rgba(28,6,8,0.75), 0 1px 2px rgba(28,6,8,0.6)" }}>
          <span className="block font-body text-[10px] md:text-[11px] tracking-[0.5em] uppercase text-[#fef2ed]/85">An</span>
          <span className="block mt-3 md:mt-4 font-display font-light leading-[0.95]" style={{ fontSize: "clamp(2.1rem, 4.6vw, 4.8rem)", letterSpacing: "0.02em" }}>
            Alexander
            <br className="md:hidden" />
            <span className="hidden md:inline"> </span>
            Bello
          </span>
          <span className="block mt-3 md:mt-4 font-body text-[10px] md:text-[11px] tracking-[0.5em] uppercase text-[#fef2ed]/85">Film</span>
        </p>
      </div>

      <div
        className="absolute left-0 right-0 bottom-0 px-6 md:px-12 pb-6 md:pb-8 flex items-end justify-between gap-6 pointer-events-none"
        style={{ animation: "hideFade 1.2s 1.1s both" }}
      >
        <p className="font-body text-[10px] md:text-[11px] tracking-[0.28em] uppercase text-[#fef2ed]/80 leading-relaxed" style={{ opacity: "calc(1 - var(--split, 0) * 4)" }}>
          {DRAFT_SELECTION.map((line, i) => (
            <span key={line} className={`block lg:inline ${i > 0 ? "text-[#fef2ed]/65 lg:text-[#fef2ed]/80" : ""}`}>
              {i > 0 && <span className="hidden lg:inline">{" · "}</span>}
              {line}
            </span>
          ))}
        </p>
      </div>

      </div>

      <style>{`
        @keyframes hideTitleIn { from { opacity: 0; letter-spacing: 0.16em; filter: blur(6px); } to { opacity: 1; letter-spacing: 0.06em; filter: blur(0); } }
        @keyframes hideFade { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { #hero h1, #hero p, #hero div { animation: none !important; } }
      `}</style>
    </section>
  );
}

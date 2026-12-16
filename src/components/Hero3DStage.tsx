import { useEffect, useRef, useState } from "react";
import { Cpu, RotateCw, Sparkles, Volume2 } from "lucide-react";
import { soundEngine } from "../audio/SoundEngine";

interface Hero3DStageProps {
  onJumpToBrigade: () => void;
}

const MOOD_CYCLE = [
  { id: "01_idle_ready", label: "IDLE READY · ORACLE SYNC", expr: "01_idle_ready" },
  { id: "05_turbo_boost", label: "TURBO OVERCLOCK · 56 PARALLEL", expr: "05_turbo_boost" },
  { id: "13_blueprint_inspect", label: "BLUEPRINT AUDIT · MCP MESH", expr: "13_blueprint_inspect" },
  { id: "12_coding_focus", label: "CODEX + CLAWD · LEASE EPOCH 2", expr: "12_coding_focus" },
  { id: "04_dj_music_vibe", label: "SKY ATELIER · AUDIO DECK", expr: "04_dj_music_vibe" },
];

export function Hero3DStage({ onJumpToBrigade }: Hero3DStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [moodIdx, setMoodIdx] = useState(0);
  const boostUntilRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    let raf = 0;
    let cleanupFn: (() => void) | undefined;

    Promise.all([
      import("three"),
      import("three/addons/loaders/GLTFLoader.js"),
    ])
      .then(async ([THREE, { GLTFLoader }]) => {
        if (!alive) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          });
        } catch {
          return;
        }

        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
        camera.position.set(0, 1.15, 6.1);
        camera.lookAt(0, 0.12, 0);

        scene.add(new THREE.HemisphereLight(0xbbe7ff, 0x161428, 1.8));
        const keyLight = new THREE.DirectionalLight(0xffe1b8, 2.8);
        keyLight.position.set(4, 6, 5);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x22d3ee, 2.2);
        rimLight.position.set(-5, 3, -3);
        scene.add(rimLight);
        const magentaRim = new THREE.PointLight(0xa855f7, 2.4, 14);
        magentaRim.position.set(2.8, 1.2, -2);
        scene.add(magentaRim);

        // Orbital command pedestal + rings
        const stageGroup = new THREE.Group();
        scene.add(stageGroup);

        const dais = new THREE.Mesh(
          new THREE.CylinderGeometry(1.45, 1.65, 0.16, 48),
          new THREE.MeshStandardMaterial({
            color: 0x111827,
            metalness: 0.72,
            roughness: 0.28,
          })
        );
        dais.position.y = -0.78;
        stageGroup.add(dais);

        const holoRing1 = new THREE.Mesh(
          new THREE.TorusGeometry(1.75, 0.022, 16, 80),
          new THREE.MeshStandardMaterial({
            color: 0x22d3ee,
            emissive: 0x22d3ee,
            emissiveIntensity: 1.4,
          })
        );
        holoRing1.rotation.x = Math.PI / 2;
        holoRing1.position.y = -0.68;
        stageGroup.add(holoRing1);

        const holoRing2 = new THREE.Mesh(
          new THREE.TorusGeometry(2.25, 0.015, 12, 84),
          new THREE.MeshStandardMaterial({
            color: 0xe06d3b,
            emissive: 0xe06d3b,
            emissiveIntensity: 1.1,
          })
        );
        holoRing2.rotation.x = Math.PI / 2.25;
        holoRing2.position.y = 0.25;
        stageGroup.add(holoRing2);

        // Orbiting station micro-satellites (Claw3D office props + telemetry nodes)
        const orbitCluster = new THREE.Group();
        scene.add(orbitCluster);

        const loader = new GLTFLoader();
        const petHolder = new THREE.Group();
        stageGroup.add(petHolder);

        try {
          const gltf = await loader.loadAsync("/models/m4st_pet_headset.glb");
          if (!alive) return;
          const pet = gltf.scene;
          const box = new THREE.Box3().setFromObject(pet);
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z, 0.01);
          const scale = 1.95 / maxDim;
          pet.scale.setScalar(scale);
          pet.updateMatrixWorld(true);
          const sBox = new THREE.Box3().setFromObject(pet);
          const center = sBox.getCenter(new THREE.Vector3());
          pet.position.set(-center.x, -0.58 - sBox.min.y, -center.z);
          petHolder.add(pet);
          setWebglReady(true);
        } catch {
          return;
        }

        // Load real Claw3D station furniture props around the dais
        const propSpecs = [
          { file: "/models/desk.glb", angle: 0.4, radius: 2.35, y: -0.58, target: 0.72 },
          { file: "/models/computerScreen.glb", angle: 2.4, radius: 2.25, y: -0.2, target: 0.56 },
          { file: "/models/kitchenCoffeeMachine.glb", angle: 4.3, radius: 2.3, y: -0.45, target: 0.48 },
        ];
        for (const spec of propSpecs) {
          loader
            .loadAsync(spec.file)
            .then((g) => {
              if (!alive) return;
              const obj = g.scene;
              const b = new THREE.Box3().setFromObject(obj);
              const s = b.getSize(new THREE.Vector3());
              const sc = spec.target / Math.max(s.x, s.y, s.z, 0.01);
              obj.scale.setScalar(sc);
              const sb = new THREE.Box3().setFromObject(obj);
              const c = sb.getCenter(new THREE.Vector3());
              const pivot = new THREE.Group();
              obj.position.set(-c.x, -c.y, -c.z);
              pivot.add(obj);
              pivot.position.set(
                Math.cos(spec.angle) * spec.radius,
                spec.y,
                Math.sin(spec.angle) * spec.radius
              );
              pivot.userData = { baseY: spec.y, phase: spec.angle };
              orbitCluster.add(pivot);
            })
            .catch(() => {});
        }

        const pointer = { x: 0, y: 0 };
        const onPointerMove = (e: PointerEvent) => {
          const rect = canvas.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          pointer.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        };
        canvas.addEventListener("pointermove", onPointerMove, { passive: true });

        const resize = () => {
          const parent = canvas.parentElement;
          if (!parent) return;
          const w = parent.clientWidth;
          const h = parent.clientHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, false);
          camera.aspect = w / Math.max(1, h);
          camera.updateProjectionMatrix();
        };
        resize();
        window.addEventListener("resize", resize);

        const clock = new THREE.Clock();
        const renderLoop = () => {
          if (!alive) return;
          const t = clock.getElapsedTime();
          const now = performance.now();
          const boost = now < boostUntilRef.current ? 3.2 : 1.0;

          if (!reduced) {
            petHolder.position.y = Math.sin(t * 2.1) * 0.07;
            petHolder.rotation.y += (pointer.x * 0.55 - petHolder.rotation.y) * 0.05 + 0.004 * boost;
            petHolder.rotation.x += (-pointer.y * 0.16 - petHolder.rotation.x) * 0.05;
            holoRing1.rotation.z = t * 0.35 * boost;
            holoRing2.rotation.z = -t * 0.25 * boost;
            orbitCluster.rotation.y = t * 0.18 * boost;
            for (const child of orbitCluster.children) {
              const baseY = (child.userData.baseY as number) ?? 0;
              const phase = (child.userData.phase as number) ?? 0;
              child.position.y = baseY + Math.sin(t * 1.8 + phase) * 0.08;
              child.rotation.y = -orbitCluster.rotation.y + phase;
            }
          }

          renderer.render(scene, camera);
          if (!reduced) {
            raf = requestAnimationFrame(renderLoop);
          }
        };
        renderLoop();

        cleanupFn = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", resize);
          canvas.removeEventListener("pointermove", onPointerMove);
          renderer.dispose();
        };
      })
      .catch(() => {});

    return () => {
      alive = false;
      cleanupFn?.();
    };
  }, []);

  const triggerPetPulse = () => {
    boostUntilRef.current = performance.now() + 1400;
    setMoodIdx((prev) => (prev + 1) % MOOD_CYCLE.length);
    soundEngine.playSfx("turbo");
  };

  const currentMood = MOOD_CYCLE[moodIdx];

  return (
    <div className="hero-stage-shell">
      <img
        src="/scenes/orbital-station-work.webp"
        alt="M4ST 56-Agent Orbital Command Bay backdrop"
        className="hero-stage-bg"
        width={1600}
        height={900}
      />
      <div className="hero-stage-scrim" aria-hidden="true" />

      <canvas
        ref={canvasRef}
        className={`hero-3d-canvas ${webglReady ? "is-ready" : ""}`}
        onClick={triggerPetPulse}
        aria-label="Interactive 3D M4ST Commander Pet wearing cyber headset"
      />

      {!webglReady && (
        <div className="hero-fallback-pet" onClick={triggerPetPulse}>
          <img
            src={`/pets/m4st/expr/${currentMood.expr}.webp`}
            alt="M4ST Pet Commander"
            width={240}
            height={240}
          />
        </div>
      )}

      <div className="hero-stage-hud-top">
        <span className="hud-chip is-live">
          <span className="pulse-dot" aria-hidden="true" />
          ORACLE 130.210.56.118 · 56 AGENTS ONLINE
        </span>
        <span className="hud-chip">
          <Cpu size={12} aria-hidden="true" />
          0.0 GB LOCAL VRAM
        </span>
      </div>

      <div className="hero-stage-hud-bottom">
        <button type="button" className="hud-action-btn" onClick={triggerPetPulse}>
          <RotateCw size={13} aria-hidden="true" />
          <span>{currentMood.label}</span>
        </button>
        <div className="hud-btn-group">
          <button
            type="button"
            className="hud-action-btn accent"
            onClick={() => {
              soundEngine.playSfx("missionStart");
              onJumpToBrigade();
            }}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>Watch 56 Pets Work</span>
          </button>
          <button
            type="button"
            className="hud-action-btn"
            onClick={() => void soundEngine.toggleBgm()}
            title="Toggle Orbital Station Soundtrack"
          >
            <Volume2 size={13} aria-hidden="true" />
            <span>BGM</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import { useGSAP } from '@gsap/react';
import { Edges, Environment, Html, Lightformer, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef, useState } from 'react';
import { PerspectiveCamera, Vector3, type Group } from 'three';
import { OSS_TOOLS, type OssTool } from '../data/clubData';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function LinuxEmblem({ active }: { active: boolean }) {
  const emissive = active ? '#4ADE80' : '#22B34F';
  const emissiveInt = active ? 0.65 : 0.22;

  return (
    <group>
      {/* Obsidian Tux body */}
      <mesh position={[0, -0.05, 0]} scale={[1, 1.25, 0.85]}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial color="#0E1419" metalness={0.72} roughness={0.22} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.44, 0.04]}>
        <sphereGeometry args={[0.27, 24, 24]} />
        <meshStandardMaterial color="#0E1419" metalness={0.72} roughness={0.22} />
      </mesh>
      {/* Crisp off-white belly */}
      <mesh position={[0, -0.06, 0.24]} scale={[0.76, 1.05, 0.55]}>
        <sphereGeometry args={[0.36, 20, 20]} />
        <meshStandardMaterial color="#F5F7F6" metalness={0.15} roughness={0.45} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.09, 0.49, 0.26]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#F5F7F6" emissive="#F5F7F6" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0.09, 0.49, 0.26]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#F5F7F6" emissive="#F5F7F6" emissiveIntensity={0.25} />
      </mesh>
      {/* FOSS-green beak */}
      <mesh position={[0, 0.39, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.085, 0.18, 8]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>
      {/* Webbed feet */}
      <mesh position={[-0.18, -0.56, 0.14]} scale={[1.1, 0.35, 1.4]}>
        <boxGeometry args={[0.18, 0.14, 0.18]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0.18, -0.56, 0.14]} scale={[1.1, 0.35, 1.4]}>
        <boxGeometry args={[0.18, 0.14, 0.18]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      {/* Glowing emerald halo ring */}
      <mesh rotation={[0.2, 0, 0]} position={[0, 0.05, -0.15]}>
        <torusGeometry args={[0.64, 0.022, 12, 48]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={active ? 1.0 : 0.35}
        />
      </mesh>
    </group>
  );
}

function GitEmblem({ active }: { active: boolean }) {
  const emissive = active ? '#4ADE80' : '#22B34F';
  const emissiveInt = active ? 0.85 : 0.3;

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      {/* Main obsidian diamond plate */}
      <mesh>
        <boxGeometry args={[0.88, 0.88, 0.18]} />
        <meshStandardMaterial color="#0E1419" metalness={0.75} roughness={0.22} />
        <Edges color={active ? '#4ADE80' : '#22B34F'} threshold={15} />
      </mesh>

      {/* Main vertical branch track */}
      <mesh position={[0, 0.04, 0.11]}>
        <boxGeometry args={[0.11, 0.72, 0.07]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* Side branch track */}
      <mesh position={[0.14, -0.02, 0.11]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.1, 0.44, 0.07]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* 3 raised commit nodes */}
      <mesh position={[0, 0.22, 0.14]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color="#4ADE80"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
        />
      </mesh>
      <mesh position={[0, -0.22, 0.14]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color="#4ADE80"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
        />
      </mesh>
      <mesh position={[0.26, -0.14, 0.14]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial
          color="#4ADE80"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
        />
      </mesh>
    </group>
  );
}

function DockerEmblem({ active }: { active: boolean }) {
  const emissive = active ? '#4ADE80' : '#22B34F';
  const emissiveInt = active ? 0.75 : 0.26;

  const containers: [number, number, number][] = [
    [-0.28, 0.08, 0],
    [-0.04, 0.08, 0],
    [0.2, 0.08, 0],
    [-0.04, 0.31, 0],
    [0.2, 0.31, 0],
  ];

  return (
    <group>
      {/* Whale obsidian hull */}
      <mesh position={[0, -0.22, 0]} scale={[1.35, 0.52, 0.68]}>
        <sphereGeometry args={[0.48, 24, 24]} />
        <meshStandardMaterial color="#0E1419" metalness={0.75} roughness={0.22} />
        <Edges color={active ? '#4ADE80' : '#22B34F'} threshold={25} />
      </mesh>

      {/* Tail fin */}
      <mesh position={[-0.66, -0.02, 0]} rotation={[0, 0, 0.55]}>
        <boxGeometry args={[0.24, 0.3, 0.12]} />
        <meshStandardMaterial
          color="#22B34F"
          emissive={emissive}
          emissiveIntensity={emissiveInt}
          metalness={0.45}
          roughness={0.25}
        />
      </mesh>

      {/* Stacked container blocks */}
      {containers.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.2, 0.18, 0.22]} />
          <meshStandardMaterial
            color="#22B34F"
            emissive={emissive}
            emissiveIntensity={emissiveInt}
            metalness={0.45}
            roughness={0.25}
          />
          <Edges color="#F5F7F6" threshold={20} />
        </mesh>
      ))}
    </group>
  );
}

interface EmblemNodeProps {
  tool: OssTool;
  index: number;
  total: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

function EmblemNode({
  tool,
  index,
  total,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: EmblemNodeProps) {
  const nodeGroupRef = useRef<Group>(null);
  const floatRef = useRef<Group>(null);

  const angle = (index / total) * Math.PI * 2;
  const radius = 2.15;
  const baseX = Math.sin(angle) * radius;
  const baseZ = Math.cos(angle) * radius;

  // GSAP click-to-zoom: visibly zoom in selected tool, scale down unselected ones
  useGSAP(
    () => {
      if (!nodeGroupRef.current) return;
      const targetScale = isSelected ? 1.45 : isHovered ? 1.05 : 0.82;
      const targetZ = isSelected ? baseZ + 0.65 : baseZ;

      gsap.to(nodeGroupRef.current.scale, {
        x: targetScale,
        y: targetScale,
        z: targetScale,
        duration: 0.65,
        ease: 'power3.out',
      });

      gsap.to(nodeGroupRef.current.position, {
        z: targetZ,
        duration: 0.65,
        ease: 'power3.out',
      });
    },
    { dependencies: [isSelected, isHovered, baseZ] },
  );

  useFrame((state) => {
    if (floatRef.current) {
      floatRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 1.4 + index * 1.7) * 0.08;
      floatRef.current.rotation.y = isSelected
        ? Math.sin(state.clock.elapsedTime * 0.7) * 0.18
        : Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.28;
    }
  });

  const active = isSelected || isHovered;

  return (
    <group ref={nodeGroupRef} position={[baseX, 0, baseZ]}>
      <group
        ref={floatRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(tool.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(tool.id);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHover(null);
        }}
      >
        {tool.id === 'linux' && <LinuxEmblem active={active} />}
        {tool.id === 'git' && <GitEmblem active={active} />}
        {tool.id === 'docker' && <DockerEmblem active={active} />}
      </group>

      <Html center position={[0, -0.95, 0]} distanceFactor={8}>
        <button
          type="button"
          onClick={() => onSelect(tool.id)}
          className={`cursor-pointer bg-transparent px-1 py-0.5 font-mono text-[11px] tracking-widest uppercase whitespace-nowrap transition-colors duration-150 ${
            active ? 'font-semibold text-[#4ADE80]' : 'text-[#8E98A4]/75 hover:text-[#F4F6F5]'
          }`}
        >
          {tool.name}
        </button>
      </Html>
    </group>
  );
}

function LabScene({
  selectedId,
  hoveredId,
  selectionSourceRef,
  onClickSelect,
  onOrbitSelect,
  onHover,
}: {
  selectedId: string;
  hoveredId: string | null;
  selectionSourceRef: React.MutableRefObject<'click' | 'orbit'>;
  onClickSelect: (id: string) => void;
  onOrbitSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  const orbitGroupRef = useRef<Group>(null);
  const isOrbitingRef = useRef(false);
  const scratchVecRef = useRef(new Vector3());
  const { camera } = useThree();

  // Detect which 3D emblem is currently in front when user drags/rotates the 3D scene
  useFrame(() => {
    if (!isOrbitingRef.current || !orbitGroupRef.current) return;

    let closestId: string | null = null;
    let minDistSq = Infinity;

    orbitGroupRef.current.children.forEach((child, idx) => {
      const tool = OSS_TOOLS[idx];
      if (!tool) return;
      child.getWorldPosition(scratchVecRef.current);
      const distSq = scratchVecRef.current.distanceToSquared(camera.position);
      if (distSq < minDistSq) {
        minDistSq = distSq;
        closestId = tool.id;
      }
    });

    if (closestId && closestId !== selectedId) {
      onOrbitSelect(closestId);
    }
  });

  // GSAP click-to-zoom: rotate selected tool to front-center only when triggered by click/tab
  useGSAP(
    () => {
      if (!orbitGroupRef.current) return;

      if (selectionSourceRef.current === 'click') {
        const idx = Math.max(
          0,
          OSS_TOOLS.findIndex((t) => t.id === selectedId),
        );
        const targetRotY = -(idx / OSS_TOOLS.length) * Math.PI * 2;

        gsap.to(orbitGroupRef.current.rotation, {
          y: targetRotY,
          duration: 0.75,
          ease: 'power3.out',
        });
      }

      if (camera instanceof PerspectiveCamera) {
        gsap.to(camera, {
          fov: 38,
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: () => camera.updateProjectionMatrix(),
        });
      }
    },
    { dependencies: [selectedId] },
  );

  return (
    <>
      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 4, 4]}
          scale={[8, 4, 1]}
          color="#F4F6F5"
        />
        <Lightformer
          form="rect"
          intensity={3.0}
          position={[-4, 1, -3]}
          scale={[6, 4, 1]}
          color="#22B34F"
        />
      </Environment>

      <ambientLight intensity={0.48} />
      <directionalLight position={[4, 6, 5]} intensity={2.1} color="#F4F6F5" />
      <pointLight position={[-3, 1, -2]} intensity={2.5} distance={9} color="#22B34F" />
      <pointLight position={[3, -1, 3]} intensity={1.4} distance={8} color="#4ADE80" />

      <group ref={orbitGroupRef}>
        {OSS_TOOLS.map((tool, index) => (
          <EmblemNode
            key={tool.id}
            tool={tool}
            index={index}
            total={OSS_TOOLS.length}
            isSelected={selectedId === tool.id}
            isHovered={hoveredId === tool.id}
            onSelect={onClickSelect}
            onHover={onHover}
          />
        ))}
      </group>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 1.85}
        onStart={() => {
          isOrbitingRef.current = true;
        }}
        onEnd={() => {
          isOrbitingRef.current = false;
        }}
      />
    </>
  );
}

export function ToolsLab3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const selectionSourceRef = useRef<'click' | 'orbit'>('click');
  const [selectedId, setSelectedId] = useState<string>(OSS_TOOLS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);

  const handleClickSelect = (id: string) => {
    selectionSourceRef.current = 'click';
    setSelectedId(id);
  };

  const handleOrbitSelect = (id: string) => {
    selectionSourceRef.current = 'orbit';
    setSelectedId(id);
  };
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.tools-heading-mask',
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.tools-stagger',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const activeTool =
    OSS_TOOLS.find((t) => t.id === (hoveredId ?? selectedId)) ?? OSS_TOOLS[0];

  const fallbackCanvas = (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
      <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
        Interactive Tool Explorer
      </p>
      <p className="mt-2 text-sm text-[#8E98A4]">
        Select any tool tab to inspect how FOSS Club CIT builds with it.
      </p>
    </div>
  );

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="bg-[#050708] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="tools-stagger text-xs font-medium tracking-widest text-[#4ADE80] uppercase">
              Open-Source Stack
            </p>
            <div className="mt-3 overflow-hidden">
              <h2 className="tools-heading-mask text-3xl font-bold tracking-tight text-[#F4F6F5] sm:text-5xl">
                Tools we ship with.
              </h2>
            </div>
          </div>
          <p className="tools-stagger text-xs text-[#8E98A4]">
            Click any 3D emblem or tab to zoom in
          </p>
        </div>

        <div className="tools-stagger mt-10 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Open 3D Canvas */}
          <div className="relative h-[280px] w-full sm:h-[430px] lg:col-span-7">
            <WebGLErrorBoundary fallback={fallbackCanvas}>
              <Canvas
                dpr={[1, 1.5]}
                camera={{ position: [0, 1.15, 5.4], fov: 44 }}
                frameloop={inView && !reducedMotion ? 'always' : 'demand'}
              >
                <LabScene
                  selectedId={selectedId}
                  hoveredId={hoveredId}
                  selectionSourceRef={selectionSourceRef}
                  onClickSelect={handleClickSelect}
                  onOrbitSelect={handleOrbitSelect}
                  onHover={setHoveredId}
                />
              </Canvas>
            </WebGLErrorBoundary>
          </div>

          {/* Open Borderless Readout Panel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 border-b border-white/[0.08] pb-3">
                {OSS_TOOLS.map((tool) => {
                  const isActive = selectedId === tool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handleClickSelect(tool.id)}
                      className={`relative cursor-pointer pb-1.5 text-xs font-medium uppercase tracking-wider transition-colors duration-150 ${
                        isActive
                          ? 'font-semibold text-[#4ADE80]'
                          : 'text-[#8E98A4] hover:text-[#F4F6F5]'
                      }`}
                    >
                      {tool.name}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 -bottom-[13px] left-0 h-[2px] bg-[#22B34F]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#4ADE80]">{activeTool.role}</span>
                  <span className="text-[#8E98A4]">{activeTool.workshopCadence}</span>
                </div>

                <h3 className="mt-2.5 text-3xl font-bold text-[#F4F6F5]">
                  {activeTool.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#F4F6F5]/90 sm:text-base">
                  {activeTool.summary}
                </p>

                <div className="mt-6 border-l-2 border-[#22B34F] pl-4">
                  <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
                    At FOSS Club CIT
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#8E98A4]">
                    {activeTool.clubUsage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

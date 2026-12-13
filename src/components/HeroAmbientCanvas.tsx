import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type { Points } from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

function AmbientGlobe({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<Points>(null);

  const positions = useMemo(() => {
    const cols = 18;
    const rows = 10;
    const arr = new Float32Array(cols * rows * 3);
    let idx = 0;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = (i - (cols - 1) / 2) * 0.78;
        const y = (j - (rows - 1) / 2) * 0.62;
        const z = Math.sin(i * 0.55) * Math.cos(j * 0.55) * 0.55 - 1.8;
        arr[idx++] = x;
        arr[idx++] = y;
        arr[idx++] = z;
      }
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current && !reducedMotion) {
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#22B34F"
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.35}
        />
      </points>

      {/* Interactive Wireframe Globe */}
      <mesh position={[0, 0, 0]} scale={1.75}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#22B34F" wireframe transparent opacity={0.38} />
      </mesh>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.7}
      />
    </>
  );
}

interface HeroAmbientCanvasProps {
  inView: boolean;
  reducedMotion: boolean;
}

export function HeroAmbientCanvas({ inView, reducedMotion }: HeroAmbientCanvasProps) {
  const fallback = (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_50%_42%,rgba(34,179,79,0.16),transparent_60%),#050708]"
    />
  );

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 46 }}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        style={{ pointerEvents: 'auto' }}
      >
        <AmbientGlobe reducedMotion={reducedMotion} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}

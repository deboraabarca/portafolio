import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const ORBIT_RADIUS = 3.3;

export default function Planet({ colors, animate = true }) {
  const moon = useRef();

  // useFrame se ejecuta en cada cuadro (≈60 veces por segundo)
  useFrame((state) => {
    if (!animate) return;
    const angle = state.clock.elapsedTime * 0.6;
    moon.current.position.set(
      Math.cos(angle) * ORBIT_RADIUS,
      0,
      Math.sin(angle) * ORBIT_RADIUS,
    );
  });

  return (
    <group>
      {/* Esfera principal */}
      <mesh>
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshStandardMaterial
          color={colors.planet}
          roughness={0.55}
          metalness={0.1}
        />
      </mesh>

      {/* Anillo y luna comparten el mismo plano inclinado */}
      <group rotation={[0.35, 0, -0.32]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ORBIT_RADIUS, 0.012, 16, 240]} />
          <meshBasicMaterial color={colors.ring} />
        </mesh>

        <mesh ref={moon} position={[ORBIT_RADIUS, 0, 0]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshBasicMaterial color={colors.moon} />
        </mesh>
      </group>
    </group>
  );
}

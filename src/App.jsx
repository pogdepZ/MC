import React, { useState, useRef, Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import ChristmasTree from "./components/ChristmasTree";
import Snow from "./components/Snow";
import FloatingPhotos from "./components/FloatingPhotos";
import "./App.css";
import noelImage from './noel6.png';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);
  const audioRef = useRef(new Audio("/noel.mp3"));

  const isMobile = useMemo(() => window.innerWidth < 768, []);

  const handleStart = () => {
    setIsStarted(true);
    audioRef.current.loop = true;
    audioRef.current.play().catch(() => {});
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* --- PHẦN ÔNG GIÀ NOEL BAY --- */}
      {isStarted && (
        <div className="santa-container">
          {/* Link ảnh bóng ông già Noel + tuần lộc chuẩn */}
          <img
            src={noelImage}
            className="santa-img"
            alt="Santa Flying"
          />

          {/* Hộp quà có tên Nhi đặt trên xe */}
          <div className="gift-box-nhi">Nhi ❤️</div>
        </div>
      )}
      {/* ----------------------------- */}

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 100,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "rgba(0,0,0,0.9)",
          opacity: isStarted ? 0 : 1,
          pointerEvents: isStarted ? "none" : "auto",
          transition: "opacity 1s ease",
        }}
      >
        <button className="btn-start" onClick={handleStart}>
          START ✨
        </button>
      </div>

      <Canvas gl={{ antialias: false }} dpr={[1, 2]}>
        <color attach="background" args={["#010204"]} />

        {/* Responsive Camera: Điện thoại lùi xa hơn để thấy hết cây */}
        <PerspectiveCamera
          makeDefault
          position={[0, 5, isMobile ? 30 : 22]}
          fov={isMobile ? 55 : 45}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={isStarted}
          autoRotateSpeed={0.8}
          minPolarAngle={Math.PI / 2.2}
          maxPolarAngle={Math.PI / 2.2}
          enableDamping
        />

        <Stars radius={100} count={5000} />

        <Suspense fallback={null}>
          <group position={[0, -4, 0]}>
            <ChristmasTree />
            {isStarted && <FloatingPhotos />}

            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
              <planeGeometry args={[100, 100]} />
              <meshStandardMaterial color="#010204" />
            </mesh>
          </group>

          <Snow />

          <EffectComposer>
            <Bloom intensity={1.5} luminanceThreshold={0.2} mipmapBlur />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}

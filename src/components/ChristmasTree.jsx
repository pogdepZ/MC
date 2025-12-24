import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ChristmasTree() {
    const pointsRef = useRef();
    const isMobile = useMemo(() => window.innerWidth < 768, []);

    const { positions, colors } = useMemo(() => {
        const p = [];
        const c = [];

        // Giảm số lượng hạt trên mobile để tăng hiệu năng
        const mainCount = isMobile ? 7000 : 12000;
        const spiralCount = isMobile ? 1500 : 3000;
        const starPointsCount = isMobile ? 1500 : 3000;

        const goldColors = [new THREE.Color('#FFD700'), new THREE.Color('#FFA500'), new THREE.Color('#FFDF00')];
        const ledColors = [new THREE.Color('#ff0000'), new THREE.Color('#00ff00'), new THREE.Color('#00ffff'), new THREE.Color('#ff00ff')];

        const pushColor = (colorObj) => c.push(colorObj.r, colorObj.g, colorObj.b);

        // 1. Tán cây
        for (let i = 0; i < mainCount; i++) {
            const t = Math.random();
            const y = t * 8;
            const radiusAtY = 3 * (1 - t);
            const angle = Math.random() * Math.PI * 2;
            const r = Math.sqrt(Math.random()) * radiusAtY;
            p.push(Math.cos(angle) * r, y, Math.sin(angle) * r);
            Math.random() > 0.85 ? pushColor(ledColors[Math.floor(Math.random() * 4)]) : pushColor(goldColors[Math.floor(Math.random() * 3)]);
        }

        // 2. Đường xoắn
        for (let i = 0; i < spiralCount; i++) {
            const t = Math.random();
            const y = t * 8;
            const radiusAtY = 3 * (1 - t);
            const spiralAngle = t * Math.PI * 12;
            const angle = spiralAngle + (Math.random() - 0.5) * 0.2;
            p.push(Math.cos(angle) * radiusAtY, y, Math.sin(angle) * radiusAtY);
            pushColor(goldColors[0]);
        }

        // 3. Ngôi sao
        const starVertices = [];
        for (let i = 0; i < 10; i++) {
            const angle = (i * Math.PI) / 5 - Math.PI / 3.5;
            const r = i % 2 === 0 ? 0.65 : 0.25;
            starVertices.push(new THREE.Vector2(Math.cos(angle) * r, Math.sin(angle) * r));
        }

        for (let i = 0; i < starPointsCount; i++) {
            const triangleIdx = Math.floor(Math.random() * 10);
            let a = Math.random(); let b = Math.random();
            if (a + b > 1) { a = 1 - a; b = 1 - b; }
            const resX = a * starVertices[triangleIdx].x + b * starVertices[(triangleIdx + 1) % 10].x;
            const resY = a * starVertices[triangleIdx].y + b * starVertices[(triangleIdx + 1) % 10].y;
            p.push(resX, 8.5 + resY, (Math.random() - 0.5) * 0.2);
            c.push(1.0, 1.0, 0.6);
        }

        return { positions: new Float32Array(p), colors: new Float32Array(c) };
    }, [isMobile]);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2;
            pointsRef.current.material.size = isMobile ? 0.06 : 0.045 + Math.abs(Math.sin(state.clock.elapsedTime * 2)) * 0.02;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
                <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.045} vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} />
        </points>
    );
}
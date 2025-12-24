import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';

export default function Snow() {
    const mesh = useRef();
    const isMobile = useMemo(() => window.innerWidth < 768, []);
    const count = isMobile ? 2000 : 5000;

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            temp.push((Math.random() - 0.5) * 40, Math.random() * 20, (Math.random() - 0.5) * 40);
        }
        return new Float32Array(temp);
    }, [count]);

    useFrame(() => {
        if (mesh.current) {
            const coords = mesh.current.geometry.attributes.position.array;
            for (let i = 0; i < count; i++) {
                coords[i * 3 + 1] -= 0.02;
                if (coords[i * 3 + 1] < -5) coords[i * 3 + 1] = 15;
            }
            mesh.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={particles} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.05} color="white" transparent opacity={0.5} />
        </points>
    );
}
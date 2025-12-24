import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Image, Billboard } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingPhotos() {
    const groupRef = useRef();
    const isMobile = useMemo(() => window.innerWidth < 768, []);

    const images = [
        '/noel1.jpeg',
        '/noel2.jpeg',
        '/noel3.jpeg',
        '/noel4.jpeg',
        '/noel5.jpeg',
    ];

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
        }
    });

    return (
        <group ref={groupRef}>
            {images.map((url, i) => {
                const angle = (i / images.length) * Math.PI * 2;
                // Co bóp bán kính ảnh cho mobile
                const radius = isMobile ? 6 : 9;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;

                return (
                    <Billboard
                        key={i}
                        position={[x, isMobile ? 1.5 : 2, z]}
                        follow={true}
                    >
                        <Image
                            url={url}
                            // Kích thước nhỏ hơn trên mobile
                            scale={isMobile ? [2.5, 2.5] : [3.5, 3.5]}
                            zoom={1}
                            transparent
                            opacity={0.9}
                            radius={0.15}
                            side={THREE.DoubleSide}
                        />
                    </Billboard>
                );
            })}
        </group>
    );
}
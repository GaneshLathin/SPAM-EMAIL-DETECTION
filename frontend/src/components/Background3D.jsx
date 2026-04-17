import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Vortex() {
    const count = 5000; // Number of particles

    const [positions, data] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const dat = new Float32Array(count * 4);

        for (let i = 0; i < count; i++) {
            const radius = Math.random() * 25 + 5; // Much larger radius (5 to 30)
            const angle = Math.random() * Math.PI * 2;
            const speed = (Math.random() * 0.5 + 0.2) * (Math.random() < 0.5 ? 1 : -1) * 0.5;
            const y = (Math.random() - 0.5) * 80; // Larger vertical spread (-40 to 40)

            pos[i * 3] = Math.cos(angle) * radius;
            pos[i * 3 + 1] = y;
            pos[i * 3 + 2] = Math.sin(angle) * radius;

            dat[i * 4] = radius;
            dat[i * 4 + 1] = angle;
            dat[i * 4 + 2] = speed;
            dat[i * 4 + 3] = y;
        }
        return [pos, dat];
    }, []);

    const ref = useRef();

    useFrame((state, delta) => {
        if (!ref.current) return;

        // Animate particles
        for (let i = 0; i < count; i++) {
            // Update angle based on speed
            data[i * 4 + 1] += data[i * 4 + 2] * delta;
            const radius = data[i * 4];
            const angle = data[i * 4 + 1];
            const y = data[i * 4 + 3];

            positions[i * 3] = Math.cos(angle) * radius;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = Math.sin(angle) * radius;
        }
        ref.current.geometry.attributes.position.needsUpdate = true;
        ref.current.rotation.z += delta * 0.05; // Slowly rotate the whole system
        ref.current.rotation.x = Math.PI / 4; // Tilt perfectly for view
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15} // Larger particles

                color="#818cf8" // Soft indigo/purple
                sizeAttenuation={true}
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}

const Background3D = () => {
    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none', background: 'transparent' }}>
            <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
                <fog attach="fog" args={['#f8fafc', 15, 30]} />
                <Vortex />
            </Canvas>
        </div>
    );
};

export default Background3D;

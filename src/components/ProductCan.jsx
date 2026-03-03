import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Decal, useTexture } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Procedural Can using Three.js CylinderGeometry
 * Uses metallic materials for the can body, cap, and nozzle.
 * Instead of Decals (which can be tricky with procedural geometries), we map a cylindrical texture
 * as the texture map of the body geometry.
 */
const ProductCan = ({
    textureUrl,
    scale = 1,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
    isHovered = false
}) => {
    const groupRef = useRef();

    // Load label texture if provided
    const texture = textureUrl ? useTexture(textureUrl) : null;
    if (texture) {
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.ClampToEdgeWrapping;
        // Adjust repeat and offset to wrap the texture correctly around the cylinder
        texture.repeat.set(1, 1);
    }

    // Smooth rotation logic
    useFrame((state, delta) => {
        if (groupRef.current) {
            // Base slow rotation
            groupRef.current.rotation.y += delta * 0.1;

            // If hovered, maybe increase rotation speed or apply subtle float
            if (isHovered) {
                groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
            } else {
                // Return to original Y
                groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, position[1], 0.1);
            }
        }
    });

    // Materials
    const blackMetalMaterial = new THREE.MeshStandardMaterial({
        color: '#0B0B0B',
        metalness: 0.8,
        roughness: 0.2,
    });

    const goldMaterial = new THREE.MeshStandardMaterial({
        color: '#D4AF37',
        metalness: 1,
        roughness: 0.15,
    });

    const bodyMaterial = texture ? new THREE.MeshStandardMaterial({
        map: texture,
        metalness: 0.5,
        roughness: 0.3,
        color: '#ffffff'
    }) : blackMetalMaterial;

    return (
        <group ref={groupRef} scale={scale} position={position} rotation={rotation} dispose={null}>

            {/* Main Can Body (Cylinder) */}
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[1, 1, 4, 64]} />
                <primitive object={bodyMaterial} attach="material" />
            </mesh>

            {/* Top curved dome of the can */}
            <mesh position={[0, 2, 0]} castShadow receiveShadow>
                <sphereGeometry args={[1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 3]} />
                <primitive object={blackMetalMaterial} attach="material" />
            </mesh>

            {/* Spray Nozzle Stem */}
            <mesh position={[0, 2.55, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.1, 0.3, 16]} />
                <primitive object={goldMaterial} attach="material" />
            </mesh>

            {/* Spray Nozzle Head */}
            <mesh position={[0, 2.75, 0]} castShadow>
                <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
                <primitive object={blackMetalMaterial} attach="material" />
            </mesh>

            {/* The spray hole (little dot on the nozzle) */}
            <mesh position={[0, 2.75, 0.3]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
                <meshStandardMaterial color="#000000" />
            </mesh>

            {/* Protective Cap (Semi-transparent or solid gold/black rim) */}
            <mesh position={[0, 2.4, 0]} castShadow>
                <cylinderGeometry args={[1, 1, 0.8, 64]} />
                <meshStandardMaterial
                    color="#1C1C1C"
                    metalness={0.7}
                    roughness={0.2}
                    transparent={true}
                    opacity={0.8}
                    side={THREE.DoubleSide}
                />
            </mesh>

        </group>
    );
};

export default ProductCan;

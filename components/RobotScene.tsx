import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

// Fix for missing JSX types for Three.js elements
// We augment both global JSX and React.JSX to cover different TS/React versions
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      sphereGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      capsuleGeometry: any;
      circleGeometry: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      sphereGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      capsuleGeometry: any;
      circleGeometry: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

const Robot = ({ message }: { message: string | null }) => {
  const group = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  
  // Animation loop
  useFrame((stateObj) => {
    const t = stateObj.clock.getElapsedTime();
    
    // Floating Body
    if (bodyRef.current) bodyRef.current.position.y = 0.6 + Math.sin(t * 1.5) * 0.05;
    if (headRef.current) headRef.current.position.y = 1.05 + Math.sin(t * 1.5 - 0.2) * 0.05;
    
    // Legs follow body with slight delay/sway for "floating standing" effect
    if (leftLegRef.current) {
        leftLegRef.current.position.y = 0.15 + Math.sin(t * 1.5 - 0.5) * 0.05;
        leftLegRef.current.rotation.x = Math.sin(t * 1) * 0.05;
    }
    if (rightLegRef.current) {
        rightLegRef.current.position.y = 0.15 + Math.sin(t * 1.5 - 0.5) * 0.05;
        rightLegRef.current.rotation.x = -Math.sin(t * 1) * 0.05;
    }
    
    if (message) {
       // --- ACTIVE / EXPLAINING STATE ---
       
       // Turn body towards content (Left)
       if (group.current) {
          group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, 0.6, 0.1);
       }

       // Head looks at content (Left and slightly down)
       if (headRef.current) {
         headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.4, 0.1);
         headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.2, 0.1);
       }

       // POINT with LEFT ARM (Towards the screen center)
       if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -1.8, 0.1); // Raise up
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.6, 0.1); // Point out
       }
       
       // Right arm relaxes
       if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1);
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.2, 0.1);
       }

    } else {
       // --- IDLE STATE ---
       
       // Face slightly forward/left
       if (group.current) {
          group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.2, 0.05);
       }

       // Head looks around gently
       if (headRef.current) {
         headRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
         headRef.current.rotation.x = Math.sin(t * 0.3) * 0.05;
       }

       // Arms sway gently at sides
       if (leftArmRef.current) {
          leftArmRef.current.rotation.x = Math.sin(t * 1) * 0.1;
          leftArmRef.current.rotation.z = 0.2;
       }
       if (rightArmRef.current) {
          rightArmRef.current.rotation.x = -Math.sin(t * 1) * 0.1;
          rightArmRef.current.rotation.z = -0.2;
       }
    }
  });

  return (
    <group ref={group}>
      {/* Body - Round Sphere */}
      <mesh ref={bodyRef} position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="white" roughness={0.2} metalness={0.4} />
      </mesh>

      {/* Head Group */}
      <group ref={headRef} position={[0, 1.05, 0]}>
        {/* Main Head Sphere */}
        <mesh>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color="white" roughness={0.2} metalness={0.4} />
        </mesh>
        {/* Face Visor (Black Glass) */}
        <mesh position={[0, 0.02, 0.2]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#111" roughness={0} metalness={0.9} />
        </mesh>
        {/* Eyes (Glowing Ovals) */}
        <mesh position={[0.07, 0.04, 0.35]} rotation={[0, 0, 0]} scale={[1, 1.2, 0.5]}>
           <sphereGeometry args={[0.03]} />
           <meshBasicMaterial color={message ? "#00ffaa" : "#00aaff"} toneMapped={false} />
        </mesh>
        <mesh position={[-0.07, 0.04, 0.35]} rotation={[0, 0, 0]} scale={[1, 1.2, 0.5]}>
           <sphereGeometry args={[0.03]} />
           <meshBasicMaterial color={message ? "#00ffaa" : "#00aaff"} toneMapped={false} />
        </mesh>
      </group>

      {/* Arms - Floating Capsules */}
      <mesh ref={leftArmRef} position={[-0.45, 0.65, 0]}>
        <capsuleGeometry args={[0.07, 0.45, 4, 8]} />
        <meshStandardMaterial color="white" roughness={0.2} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.45, 0.65, 0]}>
        <capsuleGeometry args={[0.07, 0.45, 4, 8]} />
        <meshStandardMaterial color="white" roughness={0.2} />
      </mesh>
      
      {/* Legs - Floating Capsules (Standing look) */}
      <mesh ref={leftLegRef} position={[-0.2, 0.15, 0]}>
        <capsuleGeometry args={[0.08, 0.4, 4, 8]} />
        <meshStandardMaterial color="white" roughness={0.2} />
      </mesh>
      <mesh ref={rightLegRef} position={[0.2, 0.15, 0]}>
        <capsuleGeometry args={[0.08, 0.4, 4, 8]} />
        <meshStandardMaterial color="white" roughness={0.2} />
      </mesh>

      {/* Glowing Chest Ring/Light */}
      <mesh position={[0, 0.6, 0.33]}>
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color={message ? "#00ffaa" : "#00aaff"} transparent opacity={0.8} toneMapped={false} />
      </mesh>
    </group>
  );
};

// --- MAIN SCENE ---

export const RobotScene: React.FC<{ message: string | null }> = ({ message }) => {
  const [showGreeting, setShowGreeting] = useState(false);

  useEffect(() => {
     // Initial greeting delay
     const timer1 = setTimeout(() => setShowGreeting(true), 1000);
     const timer2 = setTimeout(() => setShowGreeting(false), 6000);
     return () => {
       clearTimeout(timer1);
       clearTimeout(timer2);
     };
  }, []);

  return (
    <div className="fixed bottom-0 right-0 w-[280px] h-[450px] md:w-[350px] md:h-[550px] z-40 pointer-events-none">
       {/* Speech Bubble */}
       <div 
         className={`
           absolute top-4 left-4 right-4 z-50 
           transition-all duration-500 cubic-bezier(0.34, 1.56, 0.64, 1) transform 
           ${message || showGreeting ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-90'}
         `}
       >
         <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl text-slate-800 dark:text-slate-100 px-6 py-4 rounded-2xl rounded-br-none shadow-2xl border border-white/40 dark:border-white/10 flex flex-col mx-auto max-w-[280px]">
           <div className="flex items-center gap-2 mb-1">
             <div className={`w-2 h-2 rounded-full ${message ? 'bg-green-500 animate-pulse' : 'bg-blue-500'}`} />
             <span className="font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-widest">Assistant</span>
           </div>
           <span className="text-sm font-medium leading-relaxed">
             {message || "Hi! Hover over the cards to learn more about us."}
           </span>
         </div>
       </div>

      <Canvas shadows camera={{ position: [0, 1.2, 5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-2, 1, 3]} intensity={0.8} color="#4f46e5" />
        
        <group position={[0, -1.2, 0]}>
           {/* The Robot Character */}
           <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[0, 0.1]}>
             <Robot message={message} />
           </Float>

           <ContactShadows resolution={1024} scale={12} blur={2} opacity={0.25} far={10} color="#000000" />
        </group>
      </Canvas>
    </div>
  );
};
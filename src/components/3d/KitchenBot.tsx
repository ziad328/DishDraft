'use client';

import React, { useRef, useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import { useFrame, ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

export function KitchenBot(props: ThreeElements['group']) {
  const group = useRef<THREE.Group>(null)
  const { nodes, materials, animations } = useGLTF(
    '/kitchen_bot_-_kirby_return_to_dreamland/scene.gltf'
  ) as any
  const { actions } = useAnimations(animations, group)

  // Play the first animation if it exists
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstAction = Object.values(actions)[0];
      firstAction?.play();
    }
  }, [actions]);

  // Removed the mouse follow effect to keep the bot strictly animating its default idle
  useFrame(() => {
    // We can leave this empty or omit it entirely if we don't want any extra movement
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]} scale={0.7}>
          <group
            name="d0a0586522974defaf037366c49e44b2fbx"
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.01}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="Cylinder" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder002" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Sphere" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder003" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="hat_outter" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="head_inner" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cube004" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="hat_inner" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="handR001" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Armature" rotation={[-Math.PI / 2, 0, 0]} scale={100}>
                  <group name="Object_14">
                    <primitive object={nodes._rootJoint} />
                    <skinnedMesh
                      name="Object_17"
                      geometry={nodes.Object_17.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_17.skeleton}
                    />
                    <skinnedMesh
                      name="Object_19"
                      geometry={nodes.Object_19.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_19.skeleton}
                    />
                    <skinnedMesh
                      name="Object_21"
                      geometry={nodes.Object_21.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_21.skeleton}
                    />
                    <skinnedMesh
                      name="Object_23"
                      geometry={nodes.Object_23.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_23.skeleton}
                    />
                    <skinnedMesh
                      name="Object_25"
                      geometry={nodes.Object_25.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_25.skeleton}
                    />
                    <skinnedMesh
                      name="Object_27"
                      geometry={nodes.Object_27.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_27.skeleton}
                    />
                    <skinnedMesh
                      name="Object_29"
                      geometry={nodes.Object_29.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_29.skeleton}
                    />
                    <skinnedMesh
                      name="Object_31"
                      geometry={nodes.Object_31.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_31.skeleton}
                    />
                    <skinnedMesh
                      name="Object_33"
                      geometry={nodes.Object_33.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_33.skeleton}
                    />
                    <skinnedMesh
                      name="Object_58"
                      geometry={nodes.Object_58.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_58.skeleton}
                    />
                    <skinnedMesh
                      name="Object_60"
                      geometry={nodes.Object_60.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_60.skeleton}
                    />
                    <skinnedMesh
                      name="Object_62"
                      geometry={nodes.Object_62.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_62.skeleton}
                    />
                    <skinnedMesh
                      name="Object_64"
                      geometry={nodes.Object_64.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_64.skeleton}
                    />
                    <skinnedMesh
                      name="Object_66"
                      geometry={nodes.Object_66.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_66.skeleton}
                    />
                    <skinnedMesh
                      name="Object_68"
                      geometry={nodes.Object_68.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_68.skeleton}
                    />
                    <skinnedMesh
                      name="Object_70"
                      geometry={nodes.Object_70.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_70.skeleton}
                    />
                    <skinnedMesh
                      name="Object_72"
                      geometry={nodes.Object_72.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_72.skeleton}
                    />
                    <skinnedMesh
                      name="Object_74"
                      geometry={nodes.Object_74.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_74.skeleton}
                    />
                    <skinnedMesh
                      name="Object_76"
                      geometry={nodes.Object_76.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_76.skeleton}
                    />
                    <skinnedMesh
                      name="Object_78"
                      geometry={nodes.Object_78.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_78.skeleton}
                    />
                    <skinnedMesh
                      name="Object_80"
                      geometry={nodes.Object_80.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_80.skeleton}
                    />
                    <skinnedMesh
                      name="Object_82"
                      geometry={nodes.Object_82.geometry}
                      material={materials.kitchen_bot}
                      skeleton={nodes.Object_82.skeleton}
                    />
                    <group name="Object_16" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_18" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_20" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_22" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_24" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_26" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_28" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_30" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_32" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_57" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_59" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_61" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_63" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_65" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_67" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_69" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_71" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_73" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_75" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_77" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_79" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                    <group name="Object_81" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                  </group>
                </group>
                <group name="Cube003" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="handR" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="handL001" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="handL" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="collar" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder004" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder005" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder006" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cube002" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cylinder008" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Sphere001" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="Cube001" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="head_outter001" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/kitchen_bot_-_kirby_return_to_dreamland/scene.gltf')

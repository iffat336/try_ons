import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { createAvatarGeometry } from '../3d/AvatarBuilder';
import './AvatarViewer.css';

function AvatarViewer({ measurements, bodyShape, selectedClothing }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const avatarRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize Three.js scene
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5f5f5);

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 0, 2);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    const canvas = renderer.domElement;
    mountRef.current.appendChild(canvas);

    sceneRef.current = scene;
    cameraRef.current = camera;
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);

    // Create avatar with fallback measurements
    const finalMeasurements = measurements || { shoulder: 38, height: 170 };
    const finalBodyShape = bodyShape || { bodyShape: 'athletic', chest: 1, waist: 1, hips: 1, weightFactor: 1 };
    const avatarGroup = createAvatarGeometry(finalMeasurements, finalBodyShape);
    avatarRef.current = avatarGroup;
    scene.add(avatarGroup);

    // Handle window resize
    const handleResize = () => {
      if (!mountRef.current) return;
      const newWidth = mountRef.current.clientWidth;
      const newHeight = mountRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Slow rotation
      if (avatarRef.current) {
        avatarRef.current.rotation.y += 0.005;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup - store references for cleanup
    const mountElement = mountRef.current;

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      if (mountElement && canvas.parentNode === mountElement) {
        mountElement.removeChild(canvas);
      }
    };
  }, [measurements, bodyShape]);

  // Update clothing when selected
  useEffect(() => {
    if (selectedClothing && avatarRef.current) {
      // Remove existing clothing
      const clothingChildren = avatarRef.current.children.slice(1); // Keep body, remove clothing
      clothingChildren.forEach(child => avatarRef.current.remove(child));

      // Add new clothing (simplified - in production, load actual 3D models)
      const clothingMaterial = new THREE.MeshStandardMaterial({
        color: selectedClothing.color || 0x3498db,
        metalness: 0.2,
        roughness: 0.8,
      });

      // Simple cylinder for clothing representation
      const clothingGeometry = new THREE.CylinderGeometry(0.3, 0.25, 1, 32);
      const clothingMesh = new THREE.Mesh(clothingGeometry, clothingMaterial);
      clothingMesh.position.y = -0.2;
      clothingMesh.castShadow = true;
      clothingMesh.receiveShadow = true;

      avatarRef.current.add(clothingMesh);
    }
  }, [selectedClothing]);

  return (
    <div className="avatar-viewer">
      <div ref={mountRef} className="avatar-canvas" />
      <div className="avatar-controls">
        <p>💡 Rotate to view from different angles</p>
        {measurements && bodyShape && (
          <div className="measurements-display">
            <span>Shoulder: {measurements.shoulder}cm</span>
            <span>Height: {measurements.height}cm</span>
            <span>Shape: {bodyShape.bodyShape}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default AvatarViewer;

import * as THREE from "three";
export default function handleResize(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, canvasDiv: React.RefObject<HTMLDivElement>, _character: THREE.Object3D) {
  if (!canvasDiv.current) return;
  const {width,height} = canvasDiv.current.getBoundingClientRect();
  if (!width || !height) return;
  renderer.setSize(width,height);
  camera.aspect = width/height;
  camera.updateProjectionMatrix();
}

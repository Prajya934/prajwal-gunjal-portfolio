import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";



const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath((import.meta.env.BASE_URL + "draco/"));
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>(async (resolve, reject) => {
      try {
        const blobUrl = (import.meta.env.BASE_URL + "models/character.glb");

        let character: THREE.Object3D;
        loader.load(
          blobUrl,
          async (gltf) => {
            character = gltf.scene;
            try { await renderer.compileAsync(character, camera, scene); } catch { /* render normally */ }
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = false;
                child.receiveShadow = false;
                mesh.frustumCulled = true;
                if (mesh.material && !Array.isArray(mesh.material)) {
                  (mesh.material as THREE.ShaderMaterial).precision = 'mediump';
                }
              }
            });
            resolve(gltf);
            // Hide the desk and screen from the portrait scene.
            for (const name of ["Plane004", "screenlight"]) {
              const object = character.getObjectByName(name);
              if (object) object.visible = false;
            }
            for (const name of ["footR", "footL"]) { const bone = character.getObjectByName(name); if (bone) bone.position.y = 3.36; }
            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;

// Solo lo que usa escena.js. Se empaqueta con: npx esbuild fuente/three.mjs --bundle --minify --format=esm --outfile=vendor/three.min.js
export {WebGLRenderer,ACESFilmicToneMapping,PCFShadowMap,Scene,PerspectiveCamera,Mesh,Group,SphereGeometry,PlaneGeometry,MeshBasicMaterial,MeshStandardMaterial,MeshPhysicalMaterial,ShadowMaterial,Color,PMREMGenerator,DirectionalLight,CanvasTexture,SRGBColorSpace,Vector3,BackSide,DoubleSide} from 'three';
export {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';export {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js';

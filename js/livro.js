import * as THREE from 'https://unpkg.com/three@0.160.1/build/three.module.js';
import { OrbitControls } from 'https://unpkg.com/three@0.160.1/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'https://unpkg.com/three@0.160.1/examples/jsm/geometries/RoundedBoxGeometry.js';

// Cena básica
const el = document.getElementById('app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
camera.position.set(3.5, 0.6, 1.2);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(el.clientWidth, el.clientHeight);
renderer.shadowMap.enabled = true;
el.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = false;
controls.enableZoom = false;
controls.enableRotate = true;
controls.enablePan = false;

// Luzes
const hemi = new THREE.HemisphereLight(0xffffff, 0x222233, 0.6);
scene.add(hemi);

const dir = new THREE.DirectionalLight(0xffffff, 1);
dir.position.set(3, 5, 3);
dir.castShadow = true;
scene.add(dir);


// Dimensões do livro (em metros)
const largura = 1.50; // X (espessura da lombada)
const altura = 1.80; // Y
const profund = 0.10; // Z (espessura do miolo)


// Cantos arredondados
const bookGeo = new RoundedBoxGeometry(largura, altura, profund, 3, 0.006);

// Carregar imagens
const loader = new THREE.TextureLoader();
const texMiolo = loader.load('./assets/pages.png');
const texLombada = loader.load('./assets/lombada.png');
const texTras = loader.load('../assets/tras.png');
const texCapa = loader.load('./assets/capa.png');

// Ajustes (filtragem e mapeamento)
[texMiolo, texLombada, texTras, texCapa].forEach(t => {
    if (!t) return;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy?.() || 8;
});

// [posX, negX, posY, negY, posZ, negZ]
const matFrente = new THREE.MeshStandardMaterial({ map: texMiolo, roughness: 0.7, metalness: 0.0 });
const matTras = new THREE.MeshStandardMaterial({ map: texLombada, roughness: 0.7, metalness: 0.0 });
const matLombada = new THREE.MeshStandardMaterial({ map: texTras, roughness: 0.7, metalness: 0.0 });
const matMiolo = new THREE.MeshStandardMaterial({ map: texCapa, roughness: 1.0, metalness: 0.0 });

// Faces
const materials = [
    matFrente,   // +X
    matTras,     // -X
    matFrente,    // +Y (topo)
    matFrente,    // -Y (base)
    matMiolo,  // +Z
    matLombada     // -Z (traseira do miolo)
];

const book = new THREE.Mesh(bookGeo, materials);
book.castShadow = true;
book.rotation.y = Math.PI * 0.25; // giradinha para foto
scene.add(book);

// Animação flutuante
let t = 0;
function animate() {

    requestAnimationFrame(animate);
    t += 0.02;

    book.position.y = 0.02 * Math.sin(t) + 0.015;
    controls.update();
    renderer.render(scene, camera);
}
animate();

// Animação rotação
function animateY() {
    requestAnimationFrame(animateY);

    book.rotation.y += 0.002;

    controls.update();
    renderer.render(scene, camera);
}
animateY();

// Responsivo
window.addEventListener('resize', () => {
    renderer.setSize(el.clientWidth, el.clientHeight);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
});


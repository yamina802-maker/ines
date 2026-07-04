const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
camera.position.z = 60;

// 1. LA GALAXIE (Spirale d'étoiles)
const galaxyGeom = new THREE.BufferGeometry();
const starPos = new Float32Array(20000 * 3);
for(let i=0; i<20000; i++) {
    let angle = Math.random() * Math.PI * 20;
    let dist = Math.random() * 80;
    starPos[i*3] = Math.cos(angle) * dist;
    starPos[i*3+1] = (Math.random()-0.5) * 5;
    starPos[i*3+2] = Math.sin(angle) * dist;
}
galaxyGeom.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const galaxy = new THREE.Points(galaxyGeom, new THREE.PointsMaterial({size: 0.1, color: 0xaaaaff}));
scene.add(galaxy);

let coeur;
function animate() {
    requestAnimationFrame(animate);
    galaxy.rotation.y += 0.002; // La galaxie tourne
    if(coeur) coeur.rotation.y += 0.005; // Le coeur tourne
    renderer.render(scene, camera);
}
animate();

document.getElementById('btn-entrer').addEventListener('click', () => {
    document.getElementById('entree').style.display = 'none';
    document.getElementById('message').style.display = 'block';

    // 2. LE COEUR QUI SORT
    const heartGeom = new THREE.BufferGeometry();
    const pos = new Float32Array(15000 * 3);
    for(let i=0; i<15000; i++) {
        const t = Math.random() * Math.PI * 2;
        pos[i*3] = 16 * Math.pow(Math.sin(t), 3);
        pos[i*3+1] = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
        pos[i*3+2] = (Math.random()-0.5) * 5;
    }
    heartGeom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    coeur = new THREE.Points(heartGeom, new THREE.PointsMaterial({size: 0.1, color: 0xff007f}));
    scene.add(coeur);
});

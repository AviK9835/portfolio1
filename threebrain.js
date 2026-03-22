const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer = new THREE.WebGLRenderer();

renderer.setSize(500,400);

document.getElementById("brain-container")
.appendChild(renderer.domElement);

const geometry = new THREE.TorusKnotGeometry(10,3,100,16);

const material = new THREE.MeshBasicMaterial({
color:0x38bdf8,
wireframe:true
});

const brain = new THREE.Mesh(geometry,material);

scene.add(brain);

camera.position.z=30;

function animate(){

requestAnimationFrame(animate);

brain.rotation.x+=0.01;
brain.rotation.y+=0.01;

renderer.render(scene,camera);

}

animate();
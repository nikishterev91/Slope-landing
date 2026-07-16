export function startAnimationLoop({ scene, camera, renderer, controls , model}) {
    function animate() {
        requestAnimationFrame(animate);

        controls.update();
        renderer.render(scene, camera);
    }

    animate();
}

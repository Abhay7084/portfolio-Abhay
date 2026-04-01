// js/three-setup.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎨 Initializing THREE.js...');
    
    // Check if WebGL is supported
    if (!window.webglSupported) {
        console.warn('⚠️ WebGL not supported, skipping THREE.js setup');
        return;
    }
    
    try {
        const container = document.getElementById('threeContainer');
        if (!container) {
            console.warn('⚠️ THREE.js container not found');
            return;
        }
        
        // Initialize Three.js scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        
        const renderer = new THREE.WebGLRenderer({
            canvas: container,
            alpha: true,
            antialias: true,
            precision: 'mediump'
        });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Create ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        
        // Create directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(0, 10, 10);
        scene.add(directionalLight);
        
        // Create geometry
        const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
        const material = new THREE.MeshStandardMaterial({
            color: 0x6366f1,
            metalness: 0.5,
            roughness: 0.5
        });
        
        const torus = new THREE.Mesh(geometry, material);
        scene.add(torus);
        
        // Create particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 5000;
        const posArray = new Float32Array(particlesCount * 3);
        
        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 50;
        }
        
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.05,
            color: 0x6366f1,
            transparent: true,
            opacity: 0.8
        });
        
        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);
        
        // Position camera
        camera.position.z = 30;
        
        // Animation loop
        function animate() {
            requestAnimationFrame(animate);
            
            // Rotate torus
            torus.rotation.x += 0.005;
            torus.rotation.y += 0.005;
            
            // Rotate particles
            particlesMesh.rotation.y += 0.001;
            
            renderer.render(scene, camera);
        }
        
        animate();
        
        // Handle window resize
        window.addEventListener('resize', function() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
        
        console.log('✅ THREE.js initialized successfully');
    } catch (error) {
        console.error('❌ THREE.js error:', error);
        console.log('⚠️ Continuing without THREE.js animations');
    }
});
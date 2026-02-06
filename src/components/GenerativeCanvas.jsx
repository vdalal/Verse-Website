import React, { useEffect, useRef } from 'react';

export default function GenerativeCanvas() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 20 + 5;
                this.width = this.size * (Math.random() > 0.5 ? 3 : 1); // Rectangles or squares
                this.height = this.size;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.color = Math.random() > 0.5 ? '#7B61FF' : '#00F0FF';
                this.alpha = 0;
                this.life = 0;
                this.maxLife = Math.random() * 200 + 100;
                this.state = 'spawning'; // spawning, floating, assembling, dying
            }

            update() {
                this.life++;

                if (this.state === 'spawning') {
                    this.alpha += 0.01;
                    if (this.alpha >= 0.2) this.state = 'floating';
                } else if (this.state === 'floating') {
                    this.x += this.speedX;
                    this.y += this.speedY;

                    // drift towards center occasionally
                    if (this.life > this.maxLife - 100) {
                        this.alpha -= 0.005;
                    }
                }

                if (this.life > this.maxLife || this.alpha <= 0) {
                    this.reset();
                }
            }

            draw() {
                ctx.fillStyle = this.color;
                ctx.globalAlpha = this.alpha * 0.3; // Low opacity for background feel
                ctx.beginPath();
                ctx.roundRect(this.x, this.y, this.width, this.height, 4);
                ctx.fill();
            }
        }

        const init = () => {
            resize();
            for (let i = 0; i < 40; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            animationFrameId = requestAnimationFrame(animate);
        };

        init();
        animate();
        window.addEventListener('resize', resize);

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }} />;
}

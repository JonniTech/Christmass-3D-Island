"use client";

import { useEffect, useRef } from "react";

interface Balloon {
  x: number;
  y: number;
  r: number;
  speed: number;
  angle: number;
  wobbleSpeed: number;
  popped: boolean;
  colorSet: { base: string; light: string; dark: string };
  tailMidY: number;
  tailEndY: number;
  tailVelMid: number;
  tailVelEnd: number;
  prevX: number;
  init(firstLoad: boolean): void;
  drawString(): void;
  pop(): void;
  update(): void;
  draw(): void;
  drawBalloonPath(r: number): void;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  gravity: number;
  opacity: number;
  color: string;
  update(): void;
  draw(): void;
}

export default function BalloonBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let balloons: Balloon[] = [];
    let particles: Particle[] = [];
    let animId = 0;
    let cssWidth = window.innerWidth;
    let cssHeight = window.innerHeight;
    const mouse = { x: -2000, y: -2000 };
    const isSmallScreen = window.innerWidth < 768;
    const balloonCount = isSmallScreen ? 12 : 34;

    // Exact vibrant balloon colors from New-Tervux-Cloud-Bot
    const colors = [
      { base: "#ff2e63", light: "#ff6b8f", dark: "#9d0b2e" },
      { base: "#00d2ff", light: "#80eaff", dark: "#006a80" },
      { base: "#ffd700", light: "#fff080", dark: "#998100" },
      { base: "#9d50bb", light: "#c089d8", dark: "#4f285e" },
      { base: "#43e97b", light: "#a6f7c1", dark: "#1e6a38" },
      { base: "#ff9a9e", light: "#fecfef", dark: "#cc7a7e" },
      { base: "#00c9ff", light: "#92fe9d", dark: "#00607a" },
    ];

    class ParticleImpl implements Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      gravity = 0.2;
      opacity = 1;
      color: string;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 3.5 + 1.5;
        this.speedX = (Math.random() - 0.5) * 12;
        this.speedY = (Math.random() - 0.5) * 12;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.opacity -= 0.025;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    class BalloonImpl implements Balloon {
      x = 0;
      y = 0;
      r = 0;
      speed = 0;
      angle = 0;
      wobbleSpeed = 0;
      popped = false;
      colorSet = colors[0];
      grad: CanvasGradient | null = null;
      tailMidY = 0;
      tailEndY = 0;
      tailVelMid = 0;
      tailVelEnd = 0;
      prevX = 0;

      constructor(first = true) {
        this.init(first);
      }

      init(firstLoad: boolean) {
        this.r = isSmallScreen
          ? Math.random() * 5 + 11
          : Math.random() * 8 + 16;
        this.x = Math.random() * cssWidth;
        // Drop from top to bottom infinitely
        this.y = firstLoad
          ? Math.random() * cssHeight
          : -this.r - 140 - Math.random() * 120;

        this.colorSet = colors[Math.floor(Math.random() * colors.length)];
        if (ctx) {
          const g = ctx.createRadialGradient(
            -this.r * 0.3,
            -this.r * 0.5,
            this.r * 0.1,
            0,
            0,
            this.r * 1.5
          );
          g.addColorStop(0, this.colorSet.light);
          g.addColorStop(0.45, this.colorSet.base);
          g.addColorStop(1, this.colorSet.dark);
          this.grad = g;
        }
        this.speed = Math.random() * 0.9 + 0.4;
        this.wobbleSpeed = Math.random() * 0.02 + 0.01;
        this.angle = Math.random() * Math.PI * 2;
        this.popped = false;

        this.prevX = this.x;
        this.tailMidY = this.r + 40;
        this.tailEndY = this.r + 110;
        this.tailVelMid = 0;
        this.tailVelEnd = 0;
      }

      drawBalloonPath(r: number) {
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(0, r);
        ctx.bezierCurveTo(-r * 1.2, r * 0.8, -r * 1.3, -r * 1.2, 0, -r * 1.2);
        ctx.bezierCurveTo(r * 1.3, -r * 1.2, r * 1.2, r * 0.8, 0, r);
        ctx.closePath();
      }

      drawString() {
        if (!ctx) return;
        const dx = this.x - this.prevX;
        this.prevX = this.x;

        const stiffness = 0.08;
        const damping = 0.85;
        const gravity = 0.35;

        const midTarget = this.r + 40 + Math.abs(dx) * 8;
        this.tailVelMid += (midTarget - this.tailMidY) * stiffness;
        this.tailVelMid *= damping;
        this.tailMidY += this.tailVelMid;

        const endTarget = this.r + 110 + Math.abs(dx) * 14;
        this.tailVelEnd += (endTarget - this.tailEndY) * stiffness;
        this.tailVelEnd *= damping;
        this.tailVelEnd += gravity;
        this.tailEndY += this.tailVelEnd;

        const sway = Math.sin(this.angle * 1.8) * 6 + dx * 4;

        ctx.beginPath();
        ctx.moveTo(0, this.r + 4);
        ctx.bezierCurveTo(
          sway,
          this.tailMidY * 0.5,
          -sway,
          this.tailMidY,
          sway * 0.6,
          this.tailEndY
        );
        ctx.strokeStyle = "rgba(255, 240, 200, 0.38)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      pop() {
        if (this.popped) return;
        this.popped = true;

        for (let i = 0; i < 22; i++) {
          particles.push(new ParticleImpl(this.x, this.y, this.colorSet.base));
        }

        window.setTimeout(() => this.init(false), 1000 + Math.random() * 1000);
      }

      update() {
        if (this.popped) return;

        // Float / drop downward from top to bottom infinitely
        this.y += this.speed;
        this.angle += this.wobbleSpeed;
        this.x += Math.sin(this.angle * 0.6) * 0.8;

        const dx = this.x - mouse.x;
        const dy = this.y - this.r * 0.2 - mouse.y;
        if (Math.sqrt(dx * dx + dy * dy) < this.r + 12) {
          this.pop();
        }

        if (this.y > cssHeight + this.r + 180) this.init(false);

        this.draw();
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(Math.sin(this.angle) * 0.06);

        this.drawString();
        this.drawBalloonPath(this.r);

        ctx.fillStyle = this.grad || this.colorSet.base;
        ctx.globalAlpha = 0.97;
        ctx.fill();

        ctx.restore();
      }
    }

    const resize = () => {
      if (
        isSmallScreen &&
        balloons.length > 0 &&
        Math.abs(window.innerWidth - cssWidth) < 10
      ) {
        cssHeight = window.innerHeight;
        canvas.height = cssHeight;
        canvas.style.height = `${cssHeight}px`;
        return;
      }
      const dpr = isSmallScreen ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      cssWidth = window.innerWidth;
      cssHeight = window.innerHeight;
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      balloons = [];
      for (let i = 0; i < balloonCount; i++) {
        balloons.push(new BalloonImpl(true));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.opacity <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw();
        }
      }

      for (let i = 0; i < balloons.length; i++) {
        balloons[i].update();
      }

      animId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    resize();
    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[15] h-full w-full overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

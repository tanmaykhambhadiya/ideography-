import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Matter from 'matter-js';

const clientLogos = [
  { src: '/image/clients/AmsBee.png', theme: false },
  { src: '/image/clients/anyminute.png', theme: false },
  { src: '/image/clients/CinchEats.png', theme: false },
  { src: '/image/clients/Clive.png', theme: false },
  { src: '/image/clients/Cobler.png', theme: true },
  { src: '/image/clients/Coretribe.png', theme: true },
  { src: '/image/clients/fxm.png', theme: false },
  { src: '/image/clients/GoldenGrain.png', theme: true },
  { src: '/image/clients/HiChoice.png', theme: false },
  { src: '/image/clients/kangraHerbs.png', theme: true },
  { src: '/image/clients/Limestone.png', theme: false },
  { src: '/image/clients/Mcsam.png', theme: true },
  { src: '/image/clients/MerakiPickle.png', theme: false },
  { src: '/image/clients/petaloz.png', theme: true },
  { src: '/image/clients/Poolx.png', theme: false },
  { src: '/image/clients/Poonam.png', theme: true },
  { src: '/image/clients/Redfry.png', theme: false },
  { src: '/image/clients/regal-avenue-copy.png', theme: true },
  { src: '/image/clients/tratak-icon.png', theme: false },
  { src: '/image/clients/Wakao.png', theme: true },
  { src: '/image/clients/Yellpw-lite.png', theme: false },
];

const ClientLogos = () => {
  const sceneRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Matter.js setup
    const Engine = Matter.Engine,
          Render = Matter.Render,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite,
          Mouse = Matter.Mouse,
          MouseConstraint = Matter.MouseConstraint;

    const engine = Engine.create();
    const world = engine.world;
    world.gravity.y = 0.5;

    const width = containerRef.current.offsetWidth;
    const height = 500;

    const render = Render.create({
      element: sceneRef.current,
      engine: engine,
      options: {
        width: width,
        height: height,
        wireframes: false,
        background: 'transparent',
      }
    });

    // Boundaries
    const ground = Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true });
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true });
    const roof = Bodies.rectangle(width / 2, -50, width, 100, { isStatic: true });

    Composite.add(world, [ground, leftWall, rightWall, roof]);

    // Create logo bodies
    const logoBodies = clientLogos.map((logo, index) => {
      const x = Math.random() * (width - 100) + 50;
      const y = Math.random() * -500;
      const logoWidth = 140;
      const logoHeight = 70;
      
      return Bodies.rectangle(x, y, logoWidth, logoHeight, {
        chamfer: { radius: 20 },
        render: {
          sprite: {
            // We'll use a custom renderer or just DOM sync if sprites are tricky
            // For now, let's use DOM sync for better quality and styling
          },
          fillStyle: logo.theme ? '#ffaf00' : 'rgba(255,255,255,0.05)',
          strokeStyle: 'rgba(255,255,255,0.1)',
          lineWidth: 1
        },
        restitution: 0.6,
        friction: 0.1
      });
    });

    Composite.add(world, logoBodies);

    // Mouse control
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });

    Composite.add(world, mouseConstraint);
    render.mouse = mouse;

    // Run engine
    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // DOM Sync Logic
    const items = containerRef.current.querySelectorAll('.throwable-item');
    const update = () => {
      logoBodies.forEach((body, i) => {
        if (items[i]) {
          const { x, y } = body.position;
          const angle = body.angle;
          items[i].style.transform = `translate(${x - 70}px, ${y - 35}px) rotate(${angle}rad)`;
        }
      });
      requestAnimationFrame(update);
    };
    update();

    return () => {
      Render.stop(render);
      Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
    };
  }, []);

  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-8 max-w-4xl"
          >
            <span className="text-theme">Client:</span> Helping Brands To Grow And Say Their Success Stories To The World.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex items-start gap-4 max-w-xl"
          >
            <img src="/image/dfsdfs.png" alt="icon" className="w-12 h-12 mt-1 shrink-0" />
            <p className="text-white/60 text-lg leading-relaxed">
              We are a creative team dedicated to helping progressive fields achieve their goals. 
              We staff every project with top talent to ensure success.
            </p>
          </motion.div>
        </div>

        {/* Physics Scene */}
        <div 
          ref={containerRef}
          className="relative w-full h-[500px] border border-white/5 rounded-[40px] bg-white/[0.02] cursor-grab active:cursor-grabbing overflow-hidden"
        >
          <div ref={sceneRef} className="absolute inset-0 pointer-events-none opacity-0" />
          
          {clientLogos.map((logo, i) => (
            <div
              key={i}
              className={`throwable-item absolute top-0 left-0 w-[140px] h-[70px] flex items-center justify-center p-4 rounded-2xl border border-white/10 shadow-xl transition-colors duration-300 pointer-events-none ${logo.theme ? 'bg-theme' : 'bg-white/5 backdrop-blur-sm'}`}
              style={{ willChange: 'transform' }}
            >
              <img 
                src={logo.src} 
                alt={`Client ${i + 1}`} 
                className={`w-full h-full object-contain ${logo.theme ? 'brightness-0 invert' : 'opacity-80'}`} 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;

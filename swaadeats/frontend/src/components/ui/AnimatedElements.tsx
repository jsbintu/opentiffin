'use client';

import { motion, useInView, useAnimation, useScroll, useTransform } from 'framer-motion';
import { useRef, useEffect, ReactNode } from 'react';

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
}

export function AnimatedSection({ 
  children, 
  className = '', 
  delay = 0, 
  direction = 'up',
  duration = 0.6 
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  const directionVariants = {
    up: { y: 50, opacity: 0 },
    down: { y: -50, opacity: 0 },
    left: { x: 50, opacity: 0 },
    right: { x: -50, opacity: 0 }
  };

  useEffect(() => {
    if (isInView) {
      controls.start({
        x: 0,
        y: 0,
        opacity: 1,
        transition: {
          duration,
          delay,
          ease: [0.25, 0.25, 0.25, 0.75]
        }
      });
    }
  }, [isInView, controls, delay, duration]);

  return (
    <motion.div
      ref={ref}
      initial={directionVariants[direction]}
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredContainer({ 
  children, 
  className = '',
  staggerDelay = 0.1 
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggeredItem({ 
  children, 
  className = '' 
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { y: 20, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            duration: 0.5,
            ease: [0.25, 0.25, 0.25, 0.75]
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingElement({ 
  children, 
  className = '',
  intensity = 10,
  duration = 3 
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  duration?: number;
}) {
  return (
    <motion.div
      animate={{
        y: [-intensity, intensity, -intensity],
        rotate: [-1, 1, -1]
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PulseElement({ 
  children, 
  className = '',
  scale = 1.05,
  duration = 2 
}: {
  children: ReactNode;
  className?: string;
  scale?: number;
  duration?: number;
}) {
  return (
    <motion.div
      animate={{
        scale: [1, scale, 1]
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxElement({ 
  children, 
  className = '',
  offset = 50 
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, offset]);

  return (
    <motion.div
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScaleOnHover({ 
  children, 
  className = '',
  scale = 1.05,
  duration = 0.2 
}: {
  children: ReactNode;
  className?: string;
  scale?: number;
  duration?: number;
}) {
  return (
    <motion.div
      whileHover={{ 
        scale,
        transition: { duration }
      }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RotateOnHover({ 
  children, 
  className = '',
  rotation = 5 
}: {
  children: ReactNode;
  className?: string;
  rotation?: number;
}) {
  return (
    <motion.div
      whileHover={{ 
        rotate: rotation,
        transition: { duration: 0.2 }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideInFromSide({ 
  children, 
  className = '',
  direction = 'left',
  distance = 100 
}: {
  children: ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  distance?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ 
        x: direction === 'left' ? -distance : distance, 
        opacity: 0 
      }}
      animate={isInView ? { 
        x: 0, 
        opacity: 1 
      } : {}}
      transition={{
        duration: 0.8,
        ease: [0.25, 0.25, 0.25, 0.75]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CountUpAnimation({ 
  end, 
  duration = 2,
  className = '' 
}: {
  end: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const count = useTransform(
    useAnimation().get() as any,
    [0, 1],
    [0, end]
  );

  useEffect(() => {
    if (isInView) {
      const controls = useAnimation();
      controls.start({
        from: 0,
        to: 1,
        transition: { duration, ease: "easeOut" }
      });
    }
  }, [isInView, duration]);

  return (
    <motion.span
      ref={ref}
      className={className}
    >
      {isInView ? end : 0}
    </motion.span>
  );
}

export function TypewriterText({ 
  text, 
  className = '',
  delay = 0,
  speed = 0.05 
}: {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className={className}
    >
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: delay + (index * speed),
            duration: 0.1
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}

export function GlowEffect({ 
  children, 
  className = '',
  color = 'orange' 
}: {
  children: ReactNode;
  className?: string;
  color?: 'orange' | 'blue' | 'green' | 'purple';
}) {
  const glowColors = {
    orange: 'shadow-orange-500/50',
    blue: 'shadow-blue-500/50',
    green: 'shadow-green-500/50',
    purple: 'shadow-purple-500/50'
  };

  return (
    <motion.div
      whileHover={{
        boxShadow: `0 0 20px rgba(251, 146, 60, 0.5)`,
        transition: { duration: 0.3 }
      }}
      className={`${className} ${glowColors[color]}`}
    >
      {children}
    </motion.div>
  );
}
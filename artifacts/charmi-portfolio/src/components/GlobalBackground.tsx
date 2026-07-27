export function GlobalBackground() {
  return (
    <>
      <div className="noise-bg"></div>
      
      {/* Subtle Aurora Blurs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[150px] pointer-events-none z-[-1]" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[150px] pointer-events-none z-[-1]" />
      
      {/* Grid overlay for certain sections (we can place it globally with mask) */}
      <div 
        className="fixed inset-0 z-[-1] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          maskImage: 'radial-gradient(ellipse at center, transparent 30%, black 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 30%, black 100%)',
        }}
      />
    </>
  );
}

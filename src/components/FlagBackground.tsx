export default function FlagBackground() {
  const flags = [
    { id: 1, top: '10%', left: '8%', size: 80, opacity: 0.15 },
    { id: 2, top: '25%', left: '85%', size: 100, opacity: 0.12 },
    { id: 3, top: '60%', left: '12%', size: 90, opacity: 0.1 },
    { id: 4, top: '75%', left: '78%', size: 110, opacity: 0.13 },
    { id: 5, top: '45%', left: '5%', size: 70, opacity: 0.11 },
    { id: 6, top: '15%', left: '92%', size: 85, opacity: 0.14 },
    { id: 7, top: '80%', left: '20%', size: 95, opacity: 0.12 },
    { id: 8, top: '35%', left: '88%', size: 75, opacity: 0.13 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {flags.map((flag) => (
        <div
          key={flag.id}
          className="absolute rounded-full"
          style={{
            top: flag.top,
            left: flag.left,
            width: `${flag.size}px`,
            height: `${flag.size}px`,
            opacity: flag.opacity,
          }}
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 via-white to-red-400 animate-pulse"
            style={{ animationDuration: `${3 + Math.random() * 2}s` }}
          />
        </div>
      ))}
    </div>
  );
}

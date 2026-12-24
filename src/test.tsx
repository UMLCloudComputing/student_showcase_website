export function RainbowCard({ children }: { children: React.ReactNode }) {
    const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--x', `${e.clientX - left}px`);
        e.currentTarget.style.setProperty('--y', `${e.clientY - top}px`);
    };

    return (
        <div
            onMouseMove={onMove}
            onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--x', '50%');
                e.currentTarget.style.setProperty('--y', '50%');
            }}
            className="relative z-10 rounded-2xl bg-neutral-900 p-8 text-white [--x:50%] [--y:50%]"
        >
            <div
                className="pointer-events-none absolute -inset-1 -z-10 rounded-[inherit] opacity-85 blur-lg"
                style={{
                    background: `
            radial-gradient(240px circle at var(--x) var(--y), rgba(255,255,255,0.45), transparent 70%),
            linear-gradient(135deg, #ff0055, #ffaa00, #00dd88, #0088ff, #9944ff)
          `,
                }}
            />
            {children}
        </div>
    );
}

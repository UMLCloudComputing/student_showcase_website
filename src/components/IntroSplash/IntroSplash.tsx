import { useState, type CSSProperties, type AnimationEvent } from 'react';
import './IntroSplash.css';

// allow typescript to accept css variables like --angle in a style prop
type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export interface IntroSplashProps {
    mainLogo: string;
    logos: string[];
    onDone?: () => void;
}

export default function IntroSplash({
    mainLogo,
    logos,
    onDone,
}: IntroSplashProps) {
    const [loadedCount, setLoadedCount] = useState(0);
    const [done, setDone] = useState(false);

    const ready = loadedCount >= logos.length + 1;
    const handleImageSettled = () => setLoadedCount((n) => n + 1);

    // all logos fire their own animationEnd
    function handleAnimationEnd(e: AnimationEvent<HTMLDivElement>) {
        if (e.target === e.currentTarget && e.animationName === 'intro-lift') {
            setDone(true);
            onDone?.();
        }
    }

    if (done) return null;

    const rootVars: CSSVars = {
        '--intro-count': logos.length,
        '--intro-steps': Math.ceil(logos.length / 2),
    };
    return (
        <div
            className="intro"
            style={rootVars}
            data-ready={ready || undefined}
            onAnimationEnd={handleAnimationEnd}
            aria-hidden="true"
        >
            <img
                className="intro-logo intro-main"
                src={mainLogo}
                alt=""
                draggable={false}
                onLoad={handleImageSettled}
                onError={handleImageSettled}
            />
            {logos.map((src, i) => (
                <img
                    key={`${i}-${src}`}
                    className="intro-logo intro-sat"
                    src={src}
                    draggable={false}
                    style={satelliteVars(i)}
                    onLoad={handleImageSettled}
                    onError={handleImageSettled}
                    alt=""
                />
            ))}
        </div>
    );
}

function satelliteVars(i: number): CSSVars {
    return {
        '--i': i,
        '--side': i % 2 === 0 ? -1 : 1,
        '--step': Math.floor(i / 2) + 1,
    };
}

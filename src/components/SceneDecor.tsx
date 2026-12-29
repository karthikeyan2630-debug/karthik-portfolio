interface SceneDecorProps {
  variant?: 'light' | 'dark';
}

export default function SceneDecor({ variant = 'light' }: SceneDecorProps) {
  return (
    <div className={`zi-scene-decor zi-scene-decor--${variant}`} aria-hidden="true">
      <div className="zi-decor-wave zi-decor-wave--tl" />
      <div className="zi-decor-wave zi-decor-wave--br" />
      <div className="zi-decor-orb zi-decor-orb--tr" />
      <div className="zi-dot-matrix zi-dot-matrix--scene-tr" />
      <div className="zi-dot-matrix zi-dot-matrix--scene-bl" />
      <span className="zi-star zi-star--scene-1">✦</span>
      <span className="zi-star zi-star--scene-2">✦</span>
    </div>
  );
}

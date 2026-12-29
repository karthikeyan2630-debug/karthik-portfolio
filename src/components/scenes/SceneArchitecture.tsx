import SceneDecor from '../SceneDecor';

const LAYERS = [
  {
    id: 'interface',
    title: '01 · Interface',
    line: 'HTML5 and CSS3 views surfacing bin status, collection metrics, and monitoring alerts.',
    note: '[ADD: confirm from Bingo-AI UI source]',
  },
  {
    id: 'components',
    title: '02 · Components',
    line: 'Interactive JavaScript modules updating status panels and monitoring controls.',
    note: '[ADD: confirm from Bingo-AI JS modules]',
  },
  {
    id: 'data',
    title: '03 · Data',
    line: 'Collection metrics and AI-assisted scheduling insights feeding the interface.',
    note: '[ADD: Bingo-AI data schema / source]',
  },
];

export default function SceneArchitecture() {
  return (
    <div className="zi-scene-inner zi-arch-layout">
      <SceneDecor />
      <div className="zi-arch-header">
        <p className="zi-eyebrow zi-reveal-item">04 / UNDER THE SURFACE · BINGO-AI</p>
        <h2 className="zi-section-title zi-reveal-line">Three separated layers.</h2>
        <p className="zi-section-sub zi-reveal-item">
          Source code for Bingo-AI is not in this repository — layer notes below reflect its documented stack until source is linked.
        </p>
      </div>

      <div className="zi-layers-grid">
        {LAYERS.map((layer, idx) => (
          <div
            key={layer.id}
            className={`zi-layer-card zi-layer-stagger ${layer.id === 'data' ? 'zi-layer-card--data' : ''}`}
            style={{ transitionDelay: `${idx * 110}ms` }}
          >
            <div className="zi-layer-top">
              <strong>{layer.title}</strong>
              <span className="zi-add-tag">{layer.note}</span>
            </div>
            <p>{layer.line}</p>

            {layer.id === 'data' && (
              <div className="zi-code-window" data-zoom-target="data-code-window">
                <div className="zi-code-bar">
                  <span className="zi-dot" />
                  <span className="zi-dot" />
                  <span className="zi-dot" />
                  <span className="zi-code-title">data-layer · next: Project 03</span>
                </div>
                <pre className="zi-code-body">
                  <code>{`// [ADD: paste real Bingo-AI data layer code here]\n// Zooming in opens Project 03: Business Management System`}</code>
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

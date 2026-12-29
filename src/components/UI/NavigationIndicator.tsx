import { useState } from 'react';
import {
  Volume2,
  VolumeX,
  LayoutGrid,
  Layers,
  Home,
  FolderKanban,
  Laptop,
  MessageSquare,
} from 'lucide-react';
import { useExperienceStore, type RoomId } from '../../store/experienceStore';
import { CAMERA_WAYPOINTS } from '../Camera/CameraPath';

const BOTTOM_NAV_ITEMS: Array<{ id: RoomId; label: string; icon: typeof Home }> = [
  { id: 'CAM_HALL', label: 'Home', icon: Home },
  { id: 'CAM_GALLERY', label: 'Projects', icon: FolderKanban },
  { id: 'CAM_WORKSPACE', label: 'Workspace', icon: Laptop },
  { id: 'CAM_MEETING', label: 'Meeting', icon: MessageSquare },
];

export default function NavigationIndicator() {
  const [quickOpen, setQuickOpen] = useState(false);

  const hasEntered = useExperienceStore((s) => s.hasEntered);
  const currentRoom = useExperienceStore((s) => s.currentRoom);
  const audioMuted = useExperienceStore((s) => s.audioMuted);
  const use2DFallback = useExperienceStore((s) => s.use2DFallback);
  const toggleMute = useExperienceStore((s) => s.toggleMute);
  const requestJumpToRoom = useExperienceStore((s) => s.requestJumpToRoom);
  const skipIntro = useExperienceStore((s) => s.skipIntro);
  const setUse2DFallback = useExperienceStore((s) => s.setUse2DFallback);

  const interiorWaypoints = CAMERA_WAYPOINTS.filter((w) => w.id !== 'CAM_EXTERIOR');

  const handleQuickJump = (roomId: RoomId) => {
    if (!hasEntered) {
      skipIntro();
    }
    setTimeout(() => requestJumpToRoom(roomId), 50);
    setQuickOpen(false);
  };

  return (
    <div className="hud-layer">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="brand-pill-top hud-interactive">
          <span className="brand-dot" />
          <span className="brand-wordmark">
            <span className="brand-karthik">KARTHIK</span>
            <span className="brand-studio">.studio</span>
          </span>
        </div>

        {hasEntered && !use2DFallback && (
          <div className="room-pills hud-interactive" role="navigation" aria-label="House rooms">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                currentRoom === item.id ||
                (item.id === 'CAM_HALL' && currentRoom === 'CAM_ENTRANCE');
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`room-pill ${isActive ? 'active' : ''}`}
                  onClick={() => requestJumpToRoom(item.id)}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="hud-controls hud-interactive" style={{ position: 'relative' }}>
          <button
            type="button"
            className="pill-btn"
            onClick={toggleMute}
            aria-label={audioMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {audioMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{audioMuted ? 'Muted' : 'Sound'}</span>
          </button>

          <button
            type="button"
            className="pill-btn"
            onClick={() => setQuickOpen((prev) => !prev)}
            aria-expanded={quickOpen}
          >
            <LayoutGrid size={14} />
            <span>Quick Access</span>
          </button>

          {quickOpen && (
            <div className="quick-access-menu" role="menu">
              <div className="quick-menu-label">Jump to Room</div>
              {interiorWaypoints.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  role="menuitem"
                  className={`quick-menu-item ${currentRoom === wp.id ? 'active' : ''}`}
                  onClick={() => handleQuickJump(wp.id)}
                >
                  {wp.label}
                </button>
              ))}
              <div className="quick-menu-divider" />
              <button
                type="button"
                role="menuitem"
                className="quick-menu-item"
                onClick={() => {
                  setUse2DFallback(!use2DFallback);
                  setQuickOpen(false);
                }}
              >
                <Layers size={13} />
                <span>{use2DFallback ? 'Switch to 3D View' : 'Switch to 2D Fallback'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

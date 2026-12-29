import { useExperienceStore } from '../../store/experienceStore';
import ContactForm from './ContactForm';

export default function RoomContextOverlay() {
  const currentRoom = useExperienceStore((s) => s.currentRoom);
  const selectedProject = useExperienceStore((s) => s.selectedProject);

  if (selectedProject) return null;

  return <>{currentRoom === 'CAM_MEETING' && <ContactForm />}</>;
}

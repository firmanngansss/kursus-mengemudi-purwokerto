import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import "lenis/dist/lenis.css";
import EliteDrivingAcademyWebsite from "./EliteDrivingAcademyWebsite";

// Scroll halus. Dimatikan otomatis kalau pengunjung memilih "kurangi gerakan".
const lenisOptions = { autoRaf: true, anchors: true, lerp: 0.1, respectReducedMotion: true };

export default function App() {
  return (
    <ReactLenis root options={lenisOptions}>
      <MotionConfig reducedMotion="user">
        <EliteDrivingAcademyWebsite />
      </MotionConfig>
    </ReactLenis>
  );
}

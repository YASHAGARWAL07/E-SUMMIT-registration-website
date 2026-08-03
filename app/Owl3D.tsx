"use client";

import { useState } from "react";

type Owl3DProps = {
  className?: string;
  interactive?: boolean;
  eager?: boolean;
};

const OWL_MODEL_URL =
  "https://sketchfab.com/models/d177e1fbcce940cba32e434cc5a62f1a/embed?autostart=1&transparent=1&animation_autoplay=1&autospin=0&ui_controls=0&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&ui_hint=0&ui_help=0&ui_settings=0&ui_fullscreen=0&ui_vr=0&ui_ar=0&dnt=1";

export default function Owl3D({ className = "", interactive = false, eager = false }: Owl3DProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`owl-3d-scene ${interactive ? "is-interactive" : ""} ${loaded ? "is-loaded" : ""} ${className}`.trim()}>
      <span className="owl-3d-loader" aria-hidden="true"><i /><i /></span>
      <iframe
        src={OWL_MODEL_URL}
        title="Animated 3D flying owl"
        loading={eager ? "eager" : "lazy"}
        allow="autoplay; fullscreen; xr-spatial-tracking"
        allowFullScreen={interactive}
        tabIndex={interactive ? 0 : -1}
        aria-hidden={interactive ? undefined : true}
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
      />
      <span className="owl-feather-trail" aria-hidden="true">
        <i /><i /><i /><i /><i /><i /><i /><i />
      </span>
    </div>
  );
}

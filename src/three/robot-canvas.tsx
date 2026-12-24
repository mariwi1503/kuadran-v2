"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import type { RobotMode } from "./robot/robot-poses";
import type { RobotStage } from "./robot/robot-stage";

interface RobotCanvasProps {
  mode: RobotMode;
  className?: string;
  /** Dipanggil setelah robot tampil. */
  onReady: () => void;
  /** Dipanggil kalau WebGL tidak tersedia, supaya pemakainya menampilkan ikon biasa. */
  onFail: () => void;
}

/** Robot asisten. Hanya hiasan, jadi disembunyikan dari pembaca layar. */
export function RobotCanvas({ mode, className, onReady, onFail }: RobotCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<RobotStage>(null);
  const applyMode = useEffectEvent(() => stageRef.current?.setMode(mode));
  const handleReady = useEffectEvent(onReady);
  const handleFail = useEffectEvent(onFail);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let isCancelled = false;

    import("./robot/robot-stage")
      .then(({ createRobotStage }) => {
        if (isCancelled) return;
        stageRef.current = createRobotStage(canvas, () => handleReady());
        applyMode();
      })
      .catch((error: unknown) => {
        console.warn("Robot 3D tidak bisa ditampilkan.", error);
        if (!isCancelled) handleFail();
      });

    return () => {
      isCancelled = true;
      stageRef.current?.dispose();
      stageRef.current = null;
    };
  }, []);

  useEffect(() => stageRef.current?.setMode(mode), [mode]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

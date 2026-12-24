/** Yang sedang dilakukan robot. */
export type RobotMode = "resting" | "greeting" | "awake" | "busy";

/** `portrait` dipakai saat hanya kepalanya yang tampil. */
export type RobotPoseName = RobotMode | "portrait";

/** Sudut sendi dalam radian. Kaki dan tangan negatif berarti ke depan. */
export interface RobotPose {
  /** Putaran badan. Negatif menghadap ke kiri layar. */
  turn: number;
  lean: number;
  headX: number;
  headZ: number;
  hip: number;
  knee: number;
  leftShoulder: number;
  rightShoulder: number;
  /** Rentangan lengan ke samping. */
  leftSpread: number;
  rightSpread: number;
  leftElbow: number;
  rightElbow: number;
  /** 1 terbuka penuh, 0 terpejam. */
  eyes: number;
  laptop: number;
}

/** Duduk di lantai dengan kaki lurus ke depan. */
const sitting = { turn: -0.62, hip: -1.5, knee: 0.12, laptop: 0 } as const;
const standing = { turn: 0.3, hip: 0, knee: 0 } as const;

export const robotPoses: Record<RobotPoseName, RobotPose> = {
  resting: {
    ...sitting,
    lean: -0.3,
    headX: 0.26,
    headZ: 0.1,
    leftShoulder: 0.75,
    rightShoulder: 0.75,
    leftSpread: 0.3,
    rightSpread: 0.3,
    leftElbow: -0.1,
    rightElbow: -0.1,
    eyes: 0.28,
  },
  greeting: {
    ...sitting,
    // Menoleh ke pengunjung sambil tetap duduk.
    turn: -0.3,
    lean: 0.04,
    headX: -0.06,
    headZ: -0.1,
    leftShoulder: 0.3,
    rightShoulder: 0,
    leftSpread: 0.3,
    rightSpread: 2.5,
    leftElbow: -0.1,
    rightElbow: 0,
    eyes: 1,
  },
  portrait: {
    ...sitting,
    turn: -0.22,
    lean: 0,
    headX: 0,
    headZ: 0.06,
    leftShoulder: 0,
    rightShoulder: 0,
    leftSpread: 0.1,
    rightSpread: 0.1,
    leftElbow: 0,
    rightElbow: 0,
    eyes: 0.9,
  },
  awake: {
    ...standing,
    lean: 0,
    headX: 0,
    headZ: 0,
    leftShoulder: 0,
    rightShoulder: 0,
    leftSpread: 0.25,
    rightSpread: 0.25,
    leftElbow: -0.3,
    rightElbow: -0.3,
    eyes: 1,
    laptop: 0,
  },
  busy: {
    ...standing,
    lean: 0.1,
    headX: 0.24,
    headZ: 0,
    leftShoulder: -0.55,
    rightShoulder: -0.55,
    leftSpread: 0.12,
    rightSpread: 0.12,
    leftElbow: -0.95,
    rightElbow: -0.95,
    eyes: 0.8,
    laptop: 1,
  },
};

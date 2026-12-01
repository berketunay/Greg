import { Stage } from './types';

// ART SWAP POINT — replace these with your own cinematic CGI renders (same camera angle per stage).
// Greg: one portrait per evolution stage. Room: one apartment plate per evolution stage.
const GREG = require('../assets/images/icon.png');

export const GREG_ART: Record<Stage, any> = { 1: GREG, 2: GREG, 3: GREG };

const ROOM_PHOTO =
  'https://images.unsplash.com/photo-1648216771482-2f9b9c3d57ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMDU0ODQzfDB8MXxzZWFyY2h8M3x8Y296eSUyMGxpdmVkLWluJTIwYXBhcnRtZW50JTIwc3VubGlnaHQlMjBjb3VjaCUyMHdpbmRvdyUyMGNpdHl8ZW58MXwxfHx8MTc5NjA4NTQ4MXww&ixlib=rb-4.1.0&q=80&w=1080';

// Stages share one plate; lighting overlays in RoomScene produce the Rot → Reset → Glow-Up feel.
export const ROOM_ART: Record<Stage, { uri: string }> = {
  1: { uri: ROOM_PHOTO },
  2: { uri: ROOM_PHOTO },
  3: { uri: ROOM_PHOTO },
};

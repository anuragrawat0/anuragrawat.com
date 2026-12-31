"use client";

import { HiOutlineSpeakerWave, HiOutlineSpeakerXMark } from "react-icons/hi2";

import {
  playToggleSound,
  wakeToggleSound,
} from "@/components/sections/experience/toggle-sound";
import { setSoundMuted, useSoundMuted } from "@/lib/sound-preference";

export function SoundToggle() {
  const muted = useSoundMuted();
  const Icon = muted ? HiOutlineSpeakerXMark : HiOutlineSpeakerWave;

  function toggleSound() {
    // The click has to play while sound is on: after unmuting, before muting
    if (muted) {
      setSoundMuted(false);
      playToggleSound("open");
    } else {
      playToggleSound("close");
      setSoundMuted(true);
    }
  }

  return (
    <button
      type="button"
      onPointerEnter={wakeToggleSound}
      onFocus={wakeToggleSound}
      onClick={toggleSound}
      aria-label={muted ? "Unmute sounds" : "Mute sounds"}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] text-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <Icon aria-hidden="true" className="size-4" />
    </button>
  );
}

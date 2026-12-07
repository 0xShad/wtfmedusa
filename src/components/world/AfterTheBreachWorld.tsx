"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ArrowLeft, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { ExteriorHouseScene } from "@/components/world/ExteriorHouseScene";
import { PovDeskScene } from "@/components/world/PovDeskScene";
import { PcBrowserModal } from "@/components/world/PcBrowserModal";
import { PhonePhishingModal } from "@/components/world/PhonePhishingModal";
import { CalendarModal } from "@/components/world/CalendarModal";
import { InteractiveBroadsheet } from "@/components/game/InteractiveBroadsheet";
import { playUiSound } from "@/lib/sound";

type WorldScene = "exterior" | "desk";

export function AfterTheBreachWorld() {
  const [scene, setScene] = useState<WorldScene>("exterior");
  const [isZoomingIn, setIsZoomingIn] = useState(false);
  const [isNight, setIsNight] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [newspaperOpen, setNewspaperOpen] = useState(false);
  const [pcBrowserOpen, setPcBrowserOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [phoneHandled, setPhoneHandled] = useState(false);
  const [checkedTips, setCheckedTips] = useState<Record<string, boolean>>({});

  const checkedTipsCount = Object.values(checkedTips).filter(Boolean).length;

  const handleEnterHouse = () => {
    if (isZoomingIn) return;
    setIsZoomingIn(true);
    window.setTimeout(() => {
      setScene("desk");
      setIsZoomingIn(false);
    }, 760);
  };

  const handleStepOutside = () => {
    playUiSound("open", soundEnabled);
    setNewspaperOpen(false);
    setPcBrowserOpen(false);
    setPhoneOpen(false);
    setCalendarOpen(false);
    setScene("exterior");
  };

  const handleToggleTip = (id: string) => {
    setCheckedTips((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b122b]">
      {/* Minimal Top Floating Icons (homepage.png style — zero navbar!) */}
      <div className="pointer-events-none fixed top-5 right-6 left-6 z-30 flex items-center justify-between">
        <div className="pointer-events-auto">
          {scene === "desk" ? (
            <button
              type="button"
              onClick={handleStepOutside}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#111218] bg-[#f4f0e6] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#111218] shadow-md transition-transform hover:scale-105"
            >
              <ArrowLeft className="size-3.5" />
              <span>STEP OUTSIDE</span>
            </button>
          ) : (
            <span className="font-display text-[28px] leading-none tracking-[1.5px] text-[#f4f0e6] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              AFTER THE BREACH
            </span>
          )}
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playUiSound("hover", soundEnabled);
              setIsNight((n) => !n);
            }}
            aria-label={isNight ? "Switch to daytime sky" : "Switch to night sky"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#111218] bg-[#161c33]/85 text-[#f4f0e6] shadow-md transition-transform hover:scale-105"
          >
            {isNight ? (
              <Moon className="size-4 text-[#f5d76e]" />
            ) : (
              <Sun className="size-4 text-[#f5d76e]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#111218] bg-[#161c33]/85 text-[#f4f0e6] shadow-md transition-transform hover:scale-105"
          >
            {soundEnabled ? (
              <Volume2 className="size-4 text-[#df575c]" />
            ) : (
              <VolumeX className="size-4 text-[#a4a29e]" />
            )}
          </button>
        </div>
      </div>

      {/* Scene 1 (Walkable Street & House) -> Zoom Into Doorway -> Scene 2 (POV Desk) */}
      <AnimatePresence mode="wait">
        {scene === "exterior" ? (
          <ExteriorHouseScene
            key="exterior"
            isNight={isNight}
            isZoomingIn={isZoomingIn}
            soundEnabled={soundEnabled}
            onEnterHouse={handleEnterHouse}
          />
        ) : (
          <PovDeskScene
            key="desk"
            isNight={isNight}
            soundEnabled={soundEnabled}
            checkedTipsCount={checkedTipsCount}
            phoneHandled={phoneHandled}
            onOpenNewspaper={() => setNewspaperOpen(true)}
            onOpenPcBrowser={() => setPcBrowserOpen(true)}
            onOpenPhone={() => setPhoneOpen(true)}
            onOpenCalendar={() => setCalendarOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Vintage Archival 4-Page Broadsheet Newspaper */}
      <InteractiveBroadsheet
        open={newspaperOpen}
        soundEnabled={soundEnabled}
        onFoldPaper={() => setNewspaperOpen(false)}
      />

      {/* Interactive PC Browser Screen */}
      <PcBrowserModal
        open={pcBrowserOpen}
        soundEnabled={soundEnabled}
        checkedTips={checkedTips}
        onToggleTip={handleToggleTip}
        onClose={() => setPcBrowserOpen(false)}
      />

      {/* Interactive Smartphone Phishing Simulation */}
      <PhonePhishingModal
        open={phoneOpen}
        soundEnabled={soundEnabled}
        onPhoneHandled={() => setPhoneHandled(true)}
        onClose={() => setPhoneOpen(false)}
      />

      {/* Interactive Sep–Oct 2023 Wall Calendar */}
      <CalendarModal
        open={calendarOpen}
        soundEnabled={soundEnabled}
        onClose={() => setCalendarOpen(false)}
      />
    </div>
  );
}

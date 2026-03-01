import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Platform } from '../lib/mockData';

interface CalendarHeaderProps {
    currentMonth: string;
    onPrev: () => void;
    onNext: () => void;
    platforms: Platform[];
    onTogglePlatform: (platform: Platform) => void;
}

export function CalendarHeader({
    currentMonth,
    onPrev,
    onNext,
    platforms,
    onTogglePlatform
}: CalendarHeaderProps) {

    const PlatformToggle = ({ id, label }: { id: Platform; label: string }) => {
        const isActive = platforms.includes(id);
        return (
            <div
                className={cn(
                    "flex items-center gap-2 cursor-pointer transition-opacity",
                    !isActive && "opacity-50"
                )}
                onClick={() => onTogglePlatform(id)}
            >
                <div className={cn(
                    "w-8 h-4 rounded-full relative transition-colors",
                    isActive ? "bg-[#3b82f6]" : "bg-gray-600"
                )}>
                    <div className={cn(
                        "absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all",
                        isActive ? "right-0.5" : "left-0.5"
                    )}></div>
                </div>
                <span>{label}</span>
            </div>
        );
    };

    return (
        <div className="flex flex-col gap-6 p-6 bg-[#1a1b1e] text-white">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-xl font-medium">
                        <CalendarIcon className="text-[#3b82f6] w-6 h-6" />
                        <span>Calendar</span>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center gap-1 bg-[#2C2D31] rounded-lg p-1">
                        <button
                            onClick={onPrev}
                            className="p-1 hover:bg-[#3b3d41] rounded-md text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={onNext}
                            className="p-1 hover:bg-[#3b3d41] rounded-md text-gray-400 hover:text-white transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Social Toggles */}
                <div className="flex items-center gap-6 text-sm text-gray-400 select-none">
                    <PlatformToggle id="instagram" label="Instagram" />
                    <PlatformToggle id="linkedin" label="Linked In" />
                    <PlatformToggle id="facebook" label="Facebook" />
                </div>
            </div>

            {/* Month Display */}
            <div className="text-sm font-medium text-gray-300">
                {currentMonth}
            </div>
        </div>
    );
}

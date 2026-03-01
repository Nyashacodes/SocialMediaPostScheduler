import { format } from 'date-fns';
import { MoreHorizontal } from 'lucide-react';
import { cn } from '../lib/utils';
import type { Post } from '../lib/mockData';

interface CalendarCellProps {
    date: Date;
    isCurrentMonth: boolean;
    isToday?: boolean;
    isSelected?: boolean;
    posts?: Post[];
    onSelect: () => void;
}

export function CalendarCell({
    date,
    isCurrentMonth,
    isSelected,
    posts,
    onSelect
}: CalendarCellProps) {
    // Taking the first post to display if multiple exist
    const post = posts?.[0];

    return (
        <div
            onClick={onSelect}
            className={cn(
                "min-h-[160px] border-r border-b border-[#2C2D31] p-2 relative flex flex-col gap-2 transition-colors hover:bg-[#25262b] cursor-pointer",
                !isCurrentMonth && "opacity-30 pointer-events-none", // Disable interaction for other months
                isSelected && "bg-[#1e2025] z-10 outline outline-1 outline-blue-500"
            )}
        >
            {/* Date Number */}
            <div className={cn(
                "text-right text-lg font-medium text-gray-400",
                isSelected && "text-white"
            )}>
                {format(date, 'd')}
            </div>


            {/* Post Card */}
            {post && isCurrentMonth && (
                <div className="flex-1 bg-[#000] rounded-xl overflow-hidden relative group border border-[#333]">
                    {/* Background Image / Gradient */}
                    <div className="absolute inset-0 bg-[#00ff41] flex items-center justify-center">
                        <div className="w-full h-full opacity-80 mix-blend-multiply bg-cover bg-center" style={{ backgroundImage: `url(${post.image_url})` }}></div>
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 p-2 h-full flex flex-col justify-between text-white">
                        <div className="text-[0.6rem] leading-tight text-gray-200 opacity-90 line-clamp-3">
                            {post.caption}
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-1">
                                {/* Fake Social Icon */}
                                <div className="w-4 h-4 rounded-full bg-white flex items-center justify-center shadow-lg">
                                    <div className="w-2 h-2 bg-black rounded-full" />
                                </div>
                            </div>
                            <MoreHorizontal className="w-3 h-3 text-blue-400" />
                        </div>
                    </div>
                </div>
            )}

            {/* Extra placeholder for non-selected items to match height roughly if needed */}
            {!post && <div className="flex-1"></div>}
        </div>
    );
}

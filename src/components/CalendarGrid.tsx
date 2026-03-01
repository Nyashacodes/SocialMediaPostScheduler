import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, format } from 'date-fns';
import { CalendarCell } from './CalendarCell';
import type { Post } from '../lib/mockData';
import { Loader2 } from 'lucide-react';

interface CalendarGridProps {
    currentDate: Date;
    posts: Record<string, Post[]>; // Key is date string DD-MM-YYYY
    isLoading: boolean;
    selectedDate: Date | null;
    onSelectDate: (date: Date) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function CalendarGrid({
    currentDate,
    posts,
    isLoading,
    selectedDate,
    onSelectDate
}: CalendarGridProps) {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({
        start: startDate,
        end: endDate,
    });

    return (
        <div className="flex flex-col bg-[#1a1b1e] text-gray-200 border-t border-[#2C2D31] relative min-h-[600px]">

            {/* Loading Overlay */}
            {isLoading && (
                <div className="absolute inset-0 bg-[#1a1b1e]/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
                        <span className="text-sm text-gray-400">Loading posts...</span>
                    </div>
                </div>
            )}

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 border-b border-[#2C2D31]">
                {WEEKDAYS.map((day) => (
                    <div key={day} className="py-4 text-center text-sm font-medium text-gray-400">
                        {day}
                    </div>
                ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 bg-[#141517]">
                {calendarDays.map((day) => {
                    const dateKey = format(day, 'dd-MM-yyyy');
                    const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
                    const dayPosts = posts[dateKey];

                    return (
                        <CalendarCell
                            key={day.toISOString()}
                            date={day}
                            isCurrentMonth={isSameMonth(day, monthStart)}
                            isSelected={isSelected}
                            posts={dayPosts}
                            onSelect={() => onSelectDate(day)}
                        />
                    );
                })}
            </div>
        </div>
    );
}

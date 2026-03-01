import { useState, useEffect } from 'react';
import { CalendarHeader } from './CalendarHeader';
import { CalendarGrid } from './CalendarGrid';
import { format, addMonths, subMonths } from 'date-fns';
import { fetchPosts, type Post, type Platform } from '../lib/mockData';

export function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // Default Dec 2025
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [posts, setPosts] = useState<Record<string, Post[]>>({});
    const [isLoading, setIsLoading] = useState(false);

    // Default all platforms active
    const [platforms, setPlatforms] = useState<Platform[]>(['instagram', 'linkedin', 'facebook']);

    useEffect(() => {
        const loadPosts = async () => {
            setIsLoading(true);
            try {
                const data = await fetchPosts(currentDate, platforms);
                setPosts(data);
            } catch (error) {
                console.error("Failed to fetch posts:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadPosts();
    }, [currentDate, platforms]); // Re-fetch on month change or filter change

    const handlePrevMonth = () => setCurrentDate(prev => subMonths(prev, 1));
    const handleNextMonth = () => setCurrentDate(prev => addMonths(prev, 1));

    const togglePlatform = (platform: Platform) => {
        setPlatforms(prev =>
            prev.includes(platform)
                ? prev.filter(p => p !== platform)
                : [...prev, platform]
        );
    };

    return (
        <div className="min-h-screen bg-[#141517] text-white flex flex-col items-center py-8">
            <div className="w-full max-w-[1400px] border border-[#2C2D31] rounded-lg overflow-hidden shadow-2xl bg-[#1a1b1e]">
                <CalendarHeader
                    currentMonth={format(currentDate, 'MMMM yyyy')}
                    onPrev={handlePrevMonth}
                    onNext={handleNextMonth}
                    platforms={platforms}
                    onTogglePlatform={togglePlatform}
                />
                <CalendarGrid
                    currentDate={currentDate}
                    posts={posts}
                    isLoading={isLoading}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                />
            </div>
        </div>
    );
}

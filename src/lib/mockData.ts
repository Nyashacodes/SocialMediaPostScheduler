

export interface Post {
    campaign_id: string;
    post_id: string;
    scheduled_date: string; // ISO string
    caption: string;
    image_url: string;
    status: "scheduled" | "published";
    platform: "instagram" | "linkedin" | "facebook";
}

export type Platform = "instagram" | "linkedin" | "facebook";

const PLATFORMS: Platform[] = ["instagram", "linkedin", "facebook"];
const IMAGES = [
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
];

// Helper to generate consistent mock data for a month
const generatePostsForMonth = (year: number, month: number): Record<string, Post[]> => {
    const data: Record<string, Post[]> = {};
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        // Randomly decide if this day has posts (70% chance)
        if (Math.random() > 0.3) {
            const dateKey = `${String(day).padStart(2, '0')}-${String(month + 1).padStart(2, '0')}-${year}`;
            const postsForDay: Post[] = [];

            // Randomly decide platform for this post
            const platform = PLATFORMS[Math.floor(Math.random() * PLATFORMS.length)];

            postsForDay.push({
                campaign_id: crypto.randomUUID(),
                post_id: crypto.randomUUID(),
                scheduled_date: new Date(year, month, day, 12, 0, 0).toISOString(),
                caption: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
                image_url: IMAGES[Math.floor(Math.random() * IMAGES.length)],
                status: "scheduled",
                platform: platform
            });

            data[dateKey] = postsForDay;
        }
    }
    return data;
};

// Cache generated months to simulate persistent DB
const MONTH_CACHE: Record<string, Record<string, Post[]>> = {};

export const fetchPosts = async (
    currentDate: Date,
    platforms: Platform[]
): Promise<Record<string, Post[]>> => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const cacheKey = `${year}-${month}`;

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));

    if (!MONTH_CACHE[cacheKey]) {
        MONTH_CACHE[cacheKey] = generatePostsForMonth(year, month);
    }

    const allPosts = MONTH_CACHE[cacheKey];
    const filteredPosts: Record<string, Post[]> = {};

    Object.entries(allPosts).forEach(([dateKey, posts]) => {
        const matchingPosts = posts.filter(post => platforms.includes(post.platform));
        if (matchingPosts.length > 0) {
            filteredPosts[dateKey] = matchingPosts;
        }
    });

    return filteredPosts;
};

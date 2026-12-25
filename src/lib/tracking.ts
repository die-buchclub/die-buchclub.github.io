/**
 * Visitor counting with GoatCounter. The script in app.html counts the page that is opened first,
 * this file adds everything after that. Nothing is counted on localhost or if the script is blocked.
 */
interface Hit {
    path?: string;
    title?: string;
    referrer?: string;
    event?: boolean;
}

declare global {
    interface Window {
        goatcounter?: { count?: (hit: Hit) => void };
    }
}

/** Counts a page that was opened by a link within the site. */
export function countPage() {
    window.goatcounter?.count?.({ referrer: '' });
}

/** Counts something other than a page, for example a tap on a button. */
export function countEvent(name: string, title: string) {
    window.goatcounter?.count?.({ path: name, title, event: true });
}

const secondsInView = 2;

/**
 * Counts each section with an id once it has been in view for two seconds, as "page: section".
 * In view means that half of the section is visible, or that it fills half of the window.
 * Returns the function that stops it.
 */
export function countSections(page: string): () => void {
    const timers = new Map<Element, ReturnType<typeof setTimeout>>();

    const observer = new IntersectionObserver(
        (entries) => {
            for (const { target, intersectionRatio, intersectionRect } of entries) {
                const inView = intersectionRatio >= 0.5 || intersectionRect.height >= window.innerHeight / 2;
                if (!inView) {
                    clearTimeout(timers.get(target));
                    timers.delete(target);
                } else if (!timers.has(target)) {
                    const count = () => {
                        observer.unobserve(target);
                        countEvent(`${page}: ${target.id}`, target.querySelector('h2')?.textContent ?? target.id);
                    };
                    timers.set(target, setTimeout(count, secondsInView * 1000));
                }
            }
        },
        { threshold: Array.from({ length: 21 }, (_, step) => step / 20) }
    );

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));

    return () => {
        observer.disconnect();
        timers.forEach((timer) => clearTimeout(timer));
    };
}

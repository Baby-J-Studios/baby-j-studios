
import Link from "next/link";
import {
    FaLinkedin,
    FaThreads,
    FaGithub,
    FaPaw
} from "react-icons/fa6";

export default function SiteFooter() {
    return (
        <footer className="mt-auto flex w-full flex-col justify-center rounded-sm bg-secondary px-4 py-4 text-muted-foreground gap-3">
            <div className="grid w-full grid-cols-2 gap-x-6 gap-y-6 md:flex md:justify-between">

                <div className="col-span-2 flex flex-col gap-1">
                    <span className="text-3xl mb-1 font-bold font-accent">
                        Baby J Studios
                    </span>
                    <span className="text-sm text-muted-foreground">
                        Custom Software, Made by Humans, For Humans
                    </span>
                    <span className="text-sm text-muted-foreground">
                        Independent US-Based development studio
                    </span>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="font-semibold">
                        Explore
                    </span>
                    <Link href="/" className="text-sm text-muted-foreground hover:underline">
                        Home
                    </Link>
                    <Link href="/about" className="text-sm text-muted-foreground hover:underline">
                        About Us
                    </Link>
                    <Link href="/projects" className="text-sm text-muted-foreground hover:underline">
                        Projects
                    </Link>
                    <Link href="/contact" className="text-sm text-muted-foreground hover:underline">
                        Contact Us
                    </Link>
                </div>

                <div className="flex min-w-0 flex-col gap-1 md:mr-4">
                    <span className="font-semibold">
                        Connect
                    </span>
                    <span className="text-sm text-muted-foreground break-all">
                        info@babyjstudios.com
                    </span>
                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            href="https://www.linkedin.com/in/alex-secrest/"
                            aria-label="LinkedIn"
                            className="text-sm text-muted-foreground hover:text-marigold"
                        >
                            <FaLinkedin className="size-5" />
                        </Link>
                        <Link
                            href="https://www.threads.com/@neon_lexie"
                            aria-label="Threads"
                            className="text-sm text-muted-foreground hover:text-marigold"
                        >
                            <FaThreads className="size-5" />
                        </Link>
                        <Link
                            href="https://github.com/Baby-J-Studios"
                            aria-label="GitHub"
                            className="text-sm text-muted-foreground hover:text-marigold"
                        >
                            <FaGithub className="size-5" />
                        </Link>
                    </div>
                </div>

            </div>

            <div className="flex flex-col gap-2 border-t border-sidebar-accent-foreground pt-2 sm:flex-row sm:items-center sm:justify-between">
                <span>
                    &copy; {new Date().getFullYear()} Baby J Studios
                </span>
                <div className="flex items-center">
                    <span>Built with Care</span>
                    <FaPaw className="inline-block size-3 ml-1" />
                </div>
            </div>
        </footer>
    );
}

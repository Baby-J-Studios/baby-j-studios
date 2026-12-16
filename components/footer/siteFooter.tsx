import Link from "next/link";
import {
    FaLinkedin,
    FaThreads,
    FaInstagram,
    FaGithub,
} from "react-icons/fa6";

export default function SiteFooter() {
    return (
        <footer className="mt-auto flex w-full flex-col justify-center rounded-sm bg-secondary px-4 py-4 text-muted-foreground">
            <div className="flex w-full justify-between">
            <div className="flex flex-col gap-1">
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
                <Link href='/projects' className="text-sm text-muted-foreground hover:underline">
                    Projects
                </Link>
                <Link href="/contact" className="text-sm text-muted-foreground hover:underline">
                    Contact Us  
                </Link>
            </div>
            <div className="flex flex-col gap-1 mr-4">
                <span className="font-semibold">
                    Connect
                </span>
                <span className="text-sm text-muted-foreground">
                    info@babyjstudios.com
                </span>
                <div className="flex items-center gap-4">
                    <Link href='https://www.linkedin.com/in/alex-secrest/' className="text-sm text-muted-foreground hover:text-marigold">             
                        <FaLinkedin className="size-5" />
                    </Link>
                    
                    <Link href='https://www.threads.com/@neon_lexie' className="text-sm text-muted-foreground hover:text-marigold">
                        <FaThreads className="size-5" />
                    </Link>
                    <Link href='https://www.instagram.com/neon_lexie/' className="text-sm text-muted-foreground hover:text-marigold">
                        <FaInstagram className="size-5" />
                    </Link>
                    <Link href='https://github.com/' className="text-sm text-muted-foreground hover:text-marigold">
                        <FaGithub className="size-5" />
                    </Link>
                </div>
            </div>
            </div>
		</footer>
    )
}
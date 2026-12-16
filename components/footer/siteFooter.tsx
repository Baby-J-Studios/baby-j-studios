export default function SiteFooter() {
    return (
        <footer className="mt-auto flex w-full flex-col justify-center rounded-sm bg-popover px-4 py-4 text-muted-foreground">
            <div className="flex w-full justify-between">
            <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold font-accent">
                    Baby J Studios
                </span>
                <span className="text-sm text-muted-foreground">
                    Custom Software, Made by Humans, For Humans
                </span>
                <span className="text-sm text-muted-foreground">
                    Independent US-Based development studio
                </span>
            </div>
            </div>
		</footer>
    )
}
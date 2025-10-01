"use client"

import { LogOut, Moon, Settings, Sun, User } from "lucide-react"
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"



import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "./button";
import { useTheme } from "next-themes";
import { SidebarTrigger } from "./sidebar";
import { useRouter } from "next/navigation";



const Navbar = () => {
    
const {theme, setTheme} = useTheme();

const router = useRouter();

const handleProfileClick = () => {
  router.push("/users/test"); // <-- dynamic value can go here
};
    return (

        <nav className="p-4 flex items-center justify-between sticky bg-background top-0 z-10">

         <SidebarTrigger></SidebarTrigger>
            {/*right */}
            <div className="flex items-center gap-4">
                <Link href="/">Dahboard</Link>
         {/* theme menu */}

         <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
         {/* avatar menu */}
         
                <DropdownMenu>
                    <DropdownMenuTrigger> <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar></DropdownMenuTrigger>
                    <DropdownMenuContent sideOffset={10}>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem  onClick={handleProfileClick} >
                            <User className="mr-2 w-[1.2rem] h-[1.2rem]"/> Profile</DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="mr-2 w-[1.2rem] h-[1.2rem]"/> Settings
                        </DropdownMenuItem>
                        <DropdownMenuItem variant="destructive">
                            <LogOut className="mr-2 w-[1.2rem] h-[1.2rem]"/> Logout
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>

            </div>
        </nav>

    )
}

export default Navbar;
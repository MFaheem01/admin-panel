import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

import { AlignEndVertical, BookOpenCheck, Birdhouse, MessageCircle, User, UserRoundSearch, Signature, Bug, Settings, BadgeInfo, ChevronDown, ShieldBan, UserStar, NotepadTextDashed, SquareActivity, Server } from "lucide-react"

import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function AppSidebar() {
    return (
        <Sidebar>

            <SidebarHeader className="flex flex-row items-center gap-2 mt-3">
                <AlignEndVertical className="w-5 h-5" />
                <span className="font-bold">CN-DASH</span>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup className="flex flex-col gap-3 font-medium">
                    <SidebarMenu>
                        <SidebarGroupLabel className="text-muted-foreground text-sm">
                            General
                        </SidebarGroupLabel>

                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <Birdhouse className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Dashboard</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>

                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <BookOpenCheck className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Task</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>

                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <MessageCircle className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Chats</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <User className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Users</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <UserRoundSearch className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Secured By Clerk</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarGroupLabel className="text-sm text-muted-foreground">
                            Pages
                        </SidebarGroupLabel>
                        <SidebarMenuItem>
                            <Collapsible>

                                <CollapsibleTrigger asChild>

                                    <SidebarMenuButton>
                                        <div className="flex justify-between w-full">
                                            <div className="flex">
                                                <Signature className="w-5 h-5" />
                                                <span className="ml-2 text-[15px]">Auth</span>
                                            </div>
                                            <ChevronDown className="transition-transform duration-200 data-[state=open]:rotate-180" />
                                        </div>
                                    </SidebarMenuButton>

                                </CollapsibleTrigger>


                                <CollapsibleContent className="border-s-3 flex flex-col py-2">

                                    <SidebarMenuButton>
                                        <span>Sign In</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <span>Sign In (2 col)</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <span>Sign Up</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <span>Forget Password</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <span>OTP</span>
                                    </SidebarMenuButton>

                                </CollapsibleContent>
                            </Collapsible>

                            <Collapsible>
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton>
                                        <div className="flex justify-between w-full">
                                            <div className="flex">
                                                <Bug className="w-5 h-5" />
                                                <span className="ml-2 text-[15px]">Error</span>
                                            </div>

                                            <ChevronDown className="transition-transform duration-200 data-[state=open]:rotate-180" />

                                        </div>
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>

                                <CollapsibleContent className="border-s-3 flex flex-col py-2">

                                    <SidebarMenuButton>
                                        <ShieldBan className="w-5 h-5" />
                                        <span>Unauthorized</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <UserStar className="w-5 h-5" />
                                        <span>Forbidden</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <NotepadTextDashed className="w-5 h-5" />
                                        <span>Not found</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <SquareActivity className="w-5 h-5" />
                                        <span>Internal Server E...</span>
                                    </SidebarMenuButton>
                                    <SidebarMenuButton>
                                        <Server className="w-5 h-5" />
                                        <span>Maintenance Error</span>
                                    </SidebarMenuButton>

                                </CollapsibleContent>
                            </Collapsible>
                        </SidebarMenuItem>
                        <SidebarGroupLabel className="text-sm text-muted-foreground">
                            Other
                        </SidebarGroupLabel>

                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <Settings className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Setting</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                        <SidebarMenuItem>
                            <SidebarMenuButton>
                                <BadgeInfo className="w-5 h-5" />
                                <span className="ml-2 text-[15px]">Help center</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>

                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}
"use client";

import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/nextjs";
import { ArrowRight, Trello } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { isSignedIn, user } = useUser();
  const pathname = usePathname();

  const isDashBoardPage = pathname === "/dashboard";
  const isBoardPage = pathname?.startsWith("/boards/");

  if (isDashBoardPage) {
    return (
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 ">
            <Trello className="h-6 sm:h-6 sm:w-8  text-blue-600" />
            <span className="text-xl sm:text-2xl font-bold text-gray-900">
              Trello Clone
            </span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4 ">
            <UserButton />
          </div>
        </div>
      </header>
    );
  }
  if (isBoardPage) {
  }
  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 ">
          <Trello className="h-6 sm:h-6 sm:w-8  text-blue-600" />
          <span className="text-xl sm:text-2xl font-bold text-gray-900">
            Trello Clone
          </span>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4 "></div>
      </div>
    </header>
  );
}

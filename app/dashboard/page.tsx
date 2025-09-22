"use client";
import Navbar from "@/components/navbar";
import { useUser } from "@clerk/nextjs";
import React from "react";

export default function DashBoardPage() {
  const { user } = useUser();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 ">
            Welcome back,{" "}
            {user?.firstName ?? user?.emailAddresses[0].emailAddress}
          </h1>
          <p className="text-gray-600">
            Here&apos;s a summary of your dashboard activities.
          </p>
        </div>
      </main>
    </div>
  );
}

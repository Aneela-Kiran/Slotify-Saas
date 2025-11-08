"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import useRequireAuth from '../../../../hooks/useRequireAuth'
import GreetingCard from "@/app/components/dashboard/greetingCard";
import StatCards from "@/app/components/dashboard/staticCard";
import UpcomingPostsCard from "@/app/components/dashboard/upcomingPostCard";
import RecentDraftsCard from "@/app/components/dashboard/recentDraftsCard";


export default function DashboardPage() {

  useRequireAuth()
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
    }
    if (!token && !localStorage.getItem("token")) {
      router.push("/login");
    }
  }, [searchParams, router]);


  return (
    <div className="mx-2">
      <GreetingCard/>
      <StatCards/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <UpcomingPostsCard/>
        <RecentDraftsCard/>
      </div>
    </div>
  );
}

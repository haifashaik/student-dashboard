import Sidebar from "./components/layout/Sidebar";
import HeroTile from "./components/dashboard/HeroTile";
import CourseTile from "./components/dashboard/CourseTile";
import ActivityTile from "./components/dashboard/ActivityTile";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return <div>Failed to load courses</div>;
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <main className="flex-1 p-6">
        <section className="grid auto-rows-[180px] gap-6 md:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2 lg:row-span-2">
            <HeroTile />
          </div>

          {courses?.map((course) => (
  <CourseTile
  key={course.id}
  title={course.title}
  progress={course.progress}
  iconName={course.icon_name}
/>
))}

          <div className="lg:col-span-2">
            <ActivityTile />
          </div>

        </section>
      </main>
    </div>
  );
}
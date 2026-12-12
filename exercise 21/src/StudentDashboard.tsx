const stats = [
  { icon: "📊", label: "Average Grade", value: "88%" },
  { icon: "📚", label: "Courses", value: "3" },
  { icon: "⏰", label: "Study Hours", value: "45h" },
  { icon: "✍️", label: "Assignments", value: "12" },
];

const courses = [
  { id: 1, name: "React Fundamentals", progress: 75, next: "Components & Props", instructor: "Sarah Wilson" },
  { id: 2, name: "JavaScript Advanced", progress: 45, next: "Async/Await", instructor: "Mike Johnson" },
  { id: 3, name: "UI/UX Design", progress: 90, next: "Color Theory", instructor: "Emily Chen" },
];

const assignments = [
  { id: 1, title: "Build a Todo App", course: "React Fundamentals", status: "pending", due: "2024-03-20" },
  { id: 2, title: "API Integration", course: "JavaScript Advanced", status: "completed", due: "2024-03-18" },
  { id: 3, title: "Design System", course: "UI/UX Design", status: "in-progress", due: "2024-03-25" },
];

const announcements = [
  { id: 1, title: "New Course Available", text: "Check out our new TypeScript course!", time: "2 hours ago" },
  { id: 2, title: "Maintenance Notice", text: "Platform updates scheduled for tonight", time: "5 hours ago" },
];

const badgeClass = {
  pending: "bg-red-100 text-red-700",
  completed: "bg-emerald-100 text-emerald-700",
  "in-progress": "bg-amber-100 text-amber-700",
};

const card = "bg-white rounded-xl shadow-sm p-5";

const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-5 p-6">
        <header className={`${card} flex items-center justify-between`}>
          <div>
            <h1 className="text-xl font-bold">Welcome back, Student!</h1>
            <p className="mt-1 text-sm text-slate-500">
              Here's what's happening with your courses today.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="relative text-lg">
              🔔
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
            </span>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-linear-to-br from-violet-500 to-pink-500 text-xs font-semibold text-white">
              S
            </div>
          </div>
        </header>

        <section className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className={`${card} flex items-center gap-3`}>
              <span className="text-xl">{stat.icon}</span>
              <div>
                <div className="text-xs text-slate-500">{stat.label}</div>
                <div className="text-xl font-bold">{stat.value}</div>
              </div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[2fr_1fr]">
          <section className={card}>
            <h2 className="mb-4 text-base font-semibold">Course Progress</h2>
            <div className="flex flex-col gap-3">
              {courses.map((course) => (
                <div key={course.id} className="rounded-lg bg-slate-50 px-4 py-3.5">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">{course.name}</span>
                    <span className="text-xs text-slate-500">{course.progress}%</span>
                  </div>
                  <div className="my-2.5 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-blue-500 to-violet-500"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Next: {course.next}</span>
                    <span>{course.instructor}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex flex-col gap-5">
            <section className={card}>
              <h2 className="mb-4 text-base font-semibold">Upcoming Assignments</h2>
              <div className="flex flex-col gap-3.5">
                {assignments.map((a) => (
                  <div key={a.id} className="flex justify-between gap-2">
                    <div>
                      <div className="text-sm font-medium">{a.title}</div>
                      <div className="text-xs text-slate-500">{a.course}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] ${badgeClass[a.status]}`}>
                        {a.status}
                      </span>
                      <span className="text-xs text-slate-500">Due {a.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={card}>
              <h2 className="mb-4 text-base font-semibold">Announcements</h2>
              <div className="flex flex-col gap-4">
                {announcements.map((n) => (
                  <div key={n.id} className="border-l-[3px] border-blue-500 pl-3">
                    <div className="text-sm font-medium">{n.title}</div>
                    <p className="my-1 text-[13px] text-slate-600">{n.text}</p>
                    <span className="text-[11px] text-slate-400">{n.time}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
export default function StudyPlannerDashboard() {
  const stats = [
    { title: 'Study Hours', value: '5.5 hrs' },
    { title: 'Tasks Completed', value: '12' },
    { title: 'Upcoming Exams', value: '3' },
    { title: 'Focus Score', value: '89%' },
  ];

  const tasks = [
    'Complete DBMS Notes',
    'Practice React Hooks',
    'Revise Computer Networks',
    'Solve DSA Problems',
  ];

  const subjects = [
    { name: 'DBMS', progress: 80 },
    { name: 'Operating System', progress: 65 },
    { name: 'Computer Networks', progress: 55 },
    { name: 'React.js', progress: 90 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Navbar */}
      <div className="bg-white rounded-2xl shadow-md p-4 flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          AI Study Planner Dashboard
        </h1>

        <div className="flex gap-3 items-center">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-xl">
            Add Task
          </button>
          <img
            src="https://i.pravatar.cc/50"
            alt="profile"
            className="w-12 h-12 rounded-full"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-2xl shadow-md"
          >
            <h2 className="text-gray-500 text-lg">{item.title}</h2>
            <p className="text-3xl font-bold mt-2 text-blue-600">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Study Progress */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-5">
              Subject Progress
            </h2>

            <div className="space-y-5">
              {subjects.map((subject, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium text-gray-700">
                      {subject.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {subject.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-blue-500 h-4 rounded-full"
                      style={{ width: `${subject.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pomodoro Timer */}
          <div className="bg-white p-6 rounded-2xl shadow-md text-center">
            <h2 className="text-2xl font-semibold mb-4">Pomodoro Timer</h2>

            <div className="text-6xl font-bold text-red-500 mb-5">
              25:00
            </div>

            <div className="flex justify-center gap-4">
              <button className="bg-green-500 text-white px-6 py-2 rounded-xl">
                Start
              </button>
              <button className="bg-yellow-500 text-white px-6 py-2 rounded-xl">
                Pause
              </button>
              <button className="bg-red-500 text-white px-6 py-2 rounded-xl">
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="space-y-6">
          {/* Tasks */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Today's Tasks</h2>

            <ul className="space-y-3">
              {tasks.map((task, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between bg-gray-100 p-3 rounded-xl"
                >
                  <span>{task}</span>
                  <input type="checkbox" className="w-5 h-5" />
                </li>
              ))}
            </ul>
          </div>

          {/* AI Suggestion Box */}
          <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-3">
              AI Suggestion
            </h2>

            <p className="leading-7">
              You are weak in Computer Networks. Spend at least 2 more hours
              today on Routing Algorithms and TCP/IP concepts.
            </p>
          </div>

          {/* Exam Countdown */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Upcoming Exams</h2>

            <div className="space-y-4">
              <div className="flex justify-between bg-gray-100 p-3 rounded-xl">
                <span>DBMS</span>
                <span className="font-semibold text-red-500">5 Days</span>
              </div>

              <div className="flex justify-between bg-gray-100 p-3 rounded-xl">
                <span>OS</span>
                <span className="font-semibold text-red-500">8 Days</span>
              </div>

              <div className="flex justify-between bg-gray-100 p-3 rounded-xl">
                <span>CN</span>
                <span className="font-semibold text-red-500">12 Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-8 text-gray-500">
        MERN Stack AI Study Planner Dashboard Example
      </div>
    </div>
  );
}

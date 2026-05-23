export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Daily Routine Mobile App
          </h1>
          <p className="text-xl text-gray-600">
            Track your daily routine and view your score
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <h2 className="text-2xl font-semibold">Welcome!</h2>
          <p className="text-gray-700">
            This application helps you track your daily routines and provides insights
            into your productivity and habits.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="border rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-semibold mb-2">Track</h3>
              <p className="text-sm text-gray-600">Monitor your daily activities</p>
            </div>
            <div className="border rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">📊</div>
              <h3 className="font-semibold mb-2">Analyze</h3>
              <p className="text-sm text-gray-600">View your performance metrics</p>
            </div>
            <div className="border rounded-lg p-4 text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold mb-2">Improve</h3>
              <p className="text-sm text-gray-600">Reach your goals faster</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import LogoutButton from '@/components/LogoutButton'
import Link from 'next/link'
import { Plus } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  // Fetch user's activities
  const { data: activities, error } = await supabase
    .from('activities')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Calculate stats
  const totalRuns = activities?.length || 0
  const totalDistance = activities?.reduce((sum, act) => sum + act.distance, 0) || 0
  const totalTime = activities?.reduce((sum, act) => sum + act.duration, 0) || 0

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2 text-gray-900">Dashboard</h1>
              <p className="text-gray-700">Welcome back, {user.email}</p>
            </div>
            <LogoutButton />
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="text-3xl font-bold mb-2 text-gray-900">{totalRuns}</div>
              <div className="text-gray-700">Total Runs</div>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="text-3xl font-bold mb-2 text-gray-900">{totalDistance.toFixed(2)} km</div>
              <div className="text-gray-700">Distance</div>
            </div>
            
            <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
              <div className="text-3xl font-bold mb-2 text-gray-900">{Math.round(totalTime)} min</div>
              <div className="text-gray-700">Total Time</div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold tracking-tight text-gray-900">Recent Activities</h2>
              <Link
                href="/dashboard/add-activity"
                className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                <Plus size={20} />
                Add Activity
              </Link>
            </div>

            {!activities || activities.length === 0 ? (
              <div className="text-gray-600 text-center py-12 bg-gray-50 rounded-xl border border-gray-200">
                No activities yet. Start your first run!
              </div>
            ) : (
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-bold text-gray-900">{activity.title}</h3>
                      <span className="text-sm text-gray-600">
                        {new Date(activity.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600">Distance</div>
                        <div className="font-semibold text-gray-900">{activity.distance} km</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Duration</div>
                        <div className="font-semibold text-gray-900">{activity.duration} min</div>
                      </div>
                      <div>
                        <div className="text-gray-600">Pace</div>
                        <div className="font-semibold text-gray-900">{activity.pace} min/km</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useAuthStore } from '../store/authStore'
import { User, Mail, Calendar, Shield } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuthStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {user?.fullName || user?.username}!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* User Info Card */}
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <User className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Profile</h3>
              <p className="text-sm text-gray-500">Your account information</p>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Mail className="h-4 w-4 mr-2" />
              {user?.email}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2" />
              Member since today
            </div>
          </div>
        </div>

        {/* Roles Card */}
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Roles</h3>
              <p className="text-sm text-gray-500">Your permissions</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex flex-wrap gap-2">
              {user?.roles?.map((role) => (
                <span
                  key={role}
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    role === 'ADMIN'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="card p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-semibold">!</span>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
              <p className="text-sm text-gray-500">Available features</p>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              You have access to all basic features. 
              {user?.roles?.includes('ADMIN') && ' As an admin, you can access the admin panel.'}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center text-sm text-gray-600">
            <div className="h-2 w-2 bg-green-400 rounded-full mr-3"></div>
            Successfully logged in
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <div className="h-2 w-2 bg-blue-400 rounded-full mr-3"></div>
            Account created
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

"use client";

import { useLogout } from "@/lib/auth.hooks";
import { Button } from "@/components/ui/button";

const SimpleDashboard = () => {
  const logoutMutation = useLogout();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  🎉 Welcome to AuthFlow Dashboard
                </h1>
                <p className="text-gray-600 mt-2">
                  You're successfully authenticated!
                </p>
              </div>
              <Button
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                variant="outline"
              >
                {logoutMutation.isPending ? "Signing out..." : "Sign Out"}
              </Button>
            </div>
          </div>

          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Authentication Successful
                </h3>
                <div className="mt-2 text-sm text-green-700">
                  <p>Your login was successful! You now have access to the protected dashboard area.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">🔐 Secure Authentication</h3>
              <p className="text-gray-600">Better-Auth powered secure login with session management.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">⚡ Fast & Modern</h3>
              <p className="text-gray-600">Built with Next.js 16, React 19, and TypeScript for optimal performance.</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">🎨 Beautiful UI</h3>
              <p className="text-gray-600">Styled with Tailwind CSS and Shadcn/ui components.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;
import HypothesisBuilder from "@/components/features/HypothesisBuilder"

export default function Home() {
  return (
    <main className="min-h-screen aurora-bg-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            AI-Powered{' '}
            <span className="bg-gradient-to-r from-aurora-green-400 to-aurora-blue-400 bg-clip-text text-transparent">
              Customer Development
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Validate your hypotheses faster with adaptive AI interviews
          </p>
        </div>

        <HypothesisBuilder />
      </div>
    </main>
  )
}

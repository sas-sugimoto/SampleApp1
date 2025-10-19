import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      icon: '🤖',
      title: '高度なAI技術',
      description: '最新の自然言語処理技術により、人間のような自然な対話を実現します。',
    },
    {
      icon: '⏰',
      title: '24時間365日対応',
      description: '休日や深夜でも、お客様からの問い合わせに即座に対応します。',
    },
    {
      icon: '🌐',
      title: '多言語対応',
      description: '20言語以上に対応し、グローバルなカスタマーサポートを実現します。',
    },
    {
      icon: '📊',
      title: 'デ ータ分析',
      description: '顧客の問い合わせ内容を分析し、サービス改善のインサイトを提供します。',
    },
    {
      icon: '⚡',
      title: '高速レスポンス',
      description: '平均応答時間1秒以下。お客様を待たせません。',
    },
    {
      icon: '🔒',
      title: 'セキュリティ',
      description: '金融機関レベルのセキュリティで、お客様の情報を守ります。',
    },
  ]

  const stats = [
    { number: '500+', label: '導入企業数' },
    { number: '99.9%', label: '稼働率' },
    { number: '1秒', label: '平均応答時間' },
    { number: '95%', label: '顧客満足度' },
  ]

  const useCases = [
    {
      industry: 'EC・小売業',
      description: '商品の在庫確認、配送状況、返品手続きなど、頻繁な問い合わせを自動化',
      results: '問い合わせ対応時間を70%削減',
    },
    {
      industry: '金融・保険業',
      description: '口座開設、残高照会、保険商品の説明など、複雑な問い合わせにも対応',
      results: 'カスタマーサポートコストを50%削減',
    },
    {
      industry: 'IT・SaaS',
      description: '技術サポート、アカウント管理、機能の使い方など、専門的な質問に回答',
      results: 'サポート満足度を40%向上',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 md:py-32 transition-colors">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
              AIで変える、
              <span className="text-gradient block mt-2">
                カスタマーサポートの未来
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 animate-slide-up">
              SmartAssistの最先端AI技術で、顧客満足度を向上させ、
              <br className="hidden md:block" />
              サポートコストを大幅に削減します。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                無料相談を予約
              </Link>
              <Link
                to="/services"
                className="bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-blue-600 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all duration-300"
              >
                サービス詳細
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-gray-900 py-12 shadow-sm transition-colors">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              選ばれる理由
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              SmartAssistが提供する6つの価値
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              導入事例
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              様々な業界でご活用いただいています
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="border-2 border-gray-200 dark:border-gray-700 rounded-xl p-8 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-300 bg-white dark:bg-gray-900"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {useCase.industry}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{useCase.description}</p>
                <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-lg inline-block font-semibold text-sm">
                  {useCase.results}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 py-20 transition-colors">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            今すぐ始めましょう
          </h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-8 max-w-2xl mx-auto">
            導入まで最短1週間。専任のサポートチームが
            <br className="hidden md:block" />
            あなたのビジネスを成功に導きます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              無料相談を予約
            </Link>
            <Link
              to="/services"
              className="bg-transparent text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              料金プランを見る
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

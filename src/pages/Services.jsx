import { Link } from 'react-router-dom'

const Services = () => {
  const serviceFeatures = [
    {
      category: '基本機能',
      items: [
        '自然言語処理による高精度な応答',
        'チャット・メール・電話対応の統合管理',
        'カスタマイズ可能な応答テンプレート',
        '過去の会話履歴の自動保存',
      ],
    },
    {
      category: '高度な機能',
      items: [
        'リアルタイム感情分析',
        '自動エスカレーション機能',
        'A/Bテストによる応答最適化',
        'カスタムワークフロー構築',
      ],
    },
    {
      category: '分析・レポート',
      items: [
        'リアルタイムダッシュボード',
        '詳細な分析レポート（日次・週次・月次）',
        '顧客満足度の自動測定',
        'トレンド分析とインサイト提供',
      ],
    },
    {
      category: '連携・拡張',
      items: [
        '主要CRMシステムとの連携',
        'Slack・Teams等のビジネスツール連携',
        'RESTful API提供',
        'Webhook対応',
      ],
    },
  ]

  const pricingPlans = [
    {
      id: 'starter',
      name: 'スターター',
      price: '¥50,000',
      period: '月額',
      description: '小規模ビジネス向けの基本プラン',
      features: [
        '月間1,000件までの問い合わせ対応',
        '基本的なチャットボット機能',
        'メールサポート',
        '2言語対応',
        '基本レポート',
      ],
      recommended: false,
    },
    {
      id: 'professional',
      name: 'プロフェッショナル',
      price: '¥150,000',
      period: '月額',
      description: '成長企業向けの推奨プラン',
      features: [
        '月間10,000件までの問い合わせ対応',
        '高度なAI機能フル活用',
        '優先サポート（電話・チャット）',
        '10言語対応',
        '詳細分析レポート',
        'CRM連携',
        'カスタムワークフロー',
      ],
      recommended: true,
    },
    {
      id: 'enterprise',
      name: 'エンタープライズ',
      price: 'お問い合わせ',
      period: '',
      description: '大規模組織向けのカスタムプラン',
      features: [
        '無制限の問い合わせ対応',
        '専任カスタマーサクセスマネージャー',
        '24時間365日の電話サポート',
        '20言語以上対応',
        'カスタムレポート作成',
        'オンプレミス導入オプション',
        'SLA保証',
        '専用API',
      ],
      recommended: false,
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24 transition-colors">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              サービス詳細
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              SmartAssistが提供する包括的なAIカスタマーサポートソリューション
            </p>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              豊富な機能
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              ビジネスの成長を支える充実した機能群
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {serviceFeatures.map((category, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <span className="w-8 h-8 bg-blue-600 dark:bg-blue-500 text-white rounded-lg flex items-center justify-center mr-3 text-sm">
                    {index + 1}
                  </span>
                  {category.category}
                </h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <svg
                        className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0 mr-3"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              料金プラン
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              ビジネスの規模に合わせて選べる3つのプラン
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  plan.recommended
                    ? 'ring-4 ring-blue-600 dark:ring-blue-500 transform md:scale-105'
                    : ''
                }`}
              >
                {plan.recommended && (
                  <div className="bg-blue-600 dark:bg-blue-500 text-white text-center py-2 font-semibold text-sm">
                    おすすめ
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-gray-600 dark:text-gray-400 ml-2">/ {plan.period}</span>
                    )}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mr-3 mt-0.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
                      plan.recommended
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:scale-105'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    {plan.id === 'enterprise' ? 'お問い合わせ' : '無料で始める'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              スムーズな連携
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              お使いのツールと簡単に連携できます
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {['Salesforce', 'HubSpot', 'Slack', 'Teams', 'Shopify', 'WordPress', 'Zendesk', 'Intercom'].map(
              (tool, index) => (
                <div
                  key={index}
                  className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg text-center hover:shadow-md transition-shadow"
                >
                  <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">{tool}</div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 py-20 transition-colors">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            まずは無料相談から
          </h2>
          <p className="text-xl text-blue-100 dark:text-blue-200 mb-8 max-w-2xl mx-auto">
            お客様のビジネスに最適なプランをご提案いたします
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white dark:bg-gray-900 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            無料相談を予約
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services

const About = () => {
  const values = [
    {
      title: '革新性',
      description:
        '最先端のAI技術を追求し、常に業界をリードするソリューションを提供します。',
      icon: '💡',
    },
    {
      title: '顧客第一',
      description:
        'お客様の成功が私たちの成功。常にお客様の視点に立ったサービスを提供します。',
      icon: '🤝',
    },
    {
      title: '誠実さ',
      description:
        '透明性の高い運営と、約束を守ることを大切にします。',
      icon: '✨',
    },
    {
      title: '成長',
      description:
        '個人とチームの継続的な成長を支援し、共に発展することを目指します。',
      icon: '📈',
    },
  ]

  const team = [
    {
      name: '山田 太郎',
      position: '代表取締役CEO',
      bio: '東京大学工学部卒。大手IT企業でAI研究に従事した後、2020年にSmartAssistを創業。',
    },
    {
      name: '佐藤 花子',
      position: 'CTO',
      bio: 'スタンフォード大学でAI・機械学習を専攻。シリコンバレーのスタートアップで技術責任者を経験。',
    },
    {
      name: '鈴木 一郎',
      position: 'CSO（最高戦略責任者）',
      bio: '慶應義塾大学商学部卒。外資系コンサルティングファームで10年以上の経験。',
    },
    {
      name: '田中 美咲',
      position: 'CPO（最高プロダクト責任者）',
      bio: '京都大学情報学研究科修了。UXデザインとプロダクトマネジメントのスペシャリスト。',
    },
  ]

  const timeline = [
    {
      year: '2020',
      title: '会社設立',
      description: 'SmartAssist株式会社を東京都渋谷区に設立',
    },
    {
      year: '2021',
      title: 'サービスローンチ',
      description: 'AIカスタマーサポートプラットフォームの提供開始',
    },
    {
      year: '2022',
      title: '導入社数100社突破',
      description: '多言語対応機能をリリース、海外展開を開始',
    },
    {
      year: '2023',
      title: 'シリーズA資金調達',
      description: '20億円の資金調達を実施、研究開発体制を強化',
    },
    {
      year: '2024',
      title: '導入社数500社突破',
      description: '業界トップクラスのAIカスタマーサポートサービスへ成長',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24 transition-colors">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              会社概要
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              AIで世界中のカスタマーサポートを変革する
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-10 rounded-2xl transition-colors">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ミッション
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                最先端のAI技術を活用し、企業とお客様のコミュニケーションを革新することで、
                より良い顧客体験と効率的なビジネス運営を実現します。
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 p-10 rounded-2xl transition-colors">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                ビジョン
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                2030年までに、世界中の10万社以上の企業に私たちのAIカスタマーサポートを提供し、
                グローバルスタンダードとなることを目指します。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              私たちの価値観
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              SmartAssistを支える4つのコアバリュー
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              経営チーム
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              豊富な経験と専門知識を持つリーダー陣
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="bg-gradient-to-br from-blue-400 to-indigo-500 h-48 flex items-center justify-center">
                  <div className="w-24 h-24 bg-white dark:bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-400 dark:text-gray-600">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-3">
                    {member.position}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950 transition-colors">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              沿革
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              SmartAssistの成長の軌跡
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex mb-8 last:mb-0">
                <div className="flex flex-col items-center mr-6">
                  <div className="w-12 h-12 bg-blue-600 dark:bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {item.year}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-blue-200 dark:bg-blue-900 mt-2"></div>
                  )}
                </div>
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md flex-grow mb-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              会社情報
            </h2>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 space-y-4">
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">会社名</div>
                <div className="col-span-2 text-gray-900 dark:text-white">SmartAssist株式会社</div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">設立</div>
                <div className="col-span-2 text-gray-900 dark:text-white">2020年4月1日</div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">資本金</div>
                <div className="col-span-2 text-gray-900 dark:text-white">30億円</div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">代表者</div>
                <div className="col-span-2 text-gray-900 dark:text-white">代表取締役CEO 山田 太郎</div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">従業員数</div>
                <div className="col-span-2 text-gray-900 dark:text-white">150名（2024年4月現在）</div>
              </div>
              <div className="grid grid-cols-3 gap-4 border-b border-gray-200 dark:border-gray-700 pb-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">本社所在地</div>
                <div className="col-span-2 text-gray-900 dark:text-white">
                  〒150-0043<br />
                  東京都渋谷区道玄坂1-2-3 スマートビル 10F
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="font-semibold text-gray-700 dark:text-gray-300">事業内容</div>
                <div className="col-span-2 text-gray-900 dark:text-white">
                  AIカスタマーサポートシステムの開発・提供<br />
                  AI技術のコンサルティング
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About

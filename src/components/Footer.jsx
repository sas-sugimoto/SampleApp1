import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300 dark:text-gray-400 transition-colors">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">SA</span>
              </div>
              <div>
                <div className="text-xl font-bold text-white">SmartAssist</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">AIカスタマーサポート</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">
              最先端のAI技術で、お客様のカスタマーサポートを革新します。
              24時間365日対応、多言語対応、高精度な自動応答システムを提供しています。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">クイックリンク</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-white dark:hover:text-blue-400 transition-colors">
                  ホーム
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-white dark:hover:text-blue-400 transition-colors">
                  サービス
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-white dark:hover:text-blue-400 transition-colors">
                  会社概要
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-white dark:hover:text-blue-400 transition-colors">
                  お問い合わせ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">お問い合わせ</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-blue-400 dark:text-blue-500 flex-shrink-0 mt-0.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@smartassist.jp</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-blue-400 dark:text-blue-500 flex-shrink-0 mt-0.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>03-1234-5678</span>
              </li>
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 text-blue-400 dark:text-blue-500 flex-shrink-0 mt-0.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>東京都渋谷区道玄坂1-2-3<br />スマートビル 10F</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {currentYear} SmartAssist Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

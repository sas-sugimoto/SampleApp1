import { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import ChatDemo from './ChatDemo'

const Layout = ({ children }) => {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <Header onChatOpen={() => setIsChatOpen(true)} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <ChatDemo isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  )
}

export default Layout

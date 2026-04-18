import { useState, useEffect, useRef, useCallback } from 'react'
import { MessageCircle, X } from 'lucide-react'

export default function ChatAssistant() {
  const [visible, setVisible] = useState(false)
  const [popupOpen, setPopupOpen] = useState(false)
  const autoCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const popupRef = useRef<HTMLDivElement>(null)

  // Entrance animation after 2s
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  // Auto-close popup after 8s
  useEffect(() => {
    if (popupOpen) {
      autoCloseTimer.current = setTimeout(() => {
        setPopupOpen(false)
      }, 8000)
    }
    return () => {
      if (autoCloseTimer.current) clearTimeout(autoCloseTimer.current)
    }
  }, [popupOpen])

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        popupOpen
      ) {
        setPopupOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [popupOpen])

  const handleBubbleClick = useCallback(() => {
    if (popupOpen) {
      setPopupOpen(false)
    } else {
      setPopupOpen(true)
    }
  }, [popupOpen])

  const handleClosePopup = useCallback(() => {
    setPopupOpen(false)
  }, [])

  return (
    <div className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[999]">
      {/* Popup */}
      {popupOpen && (
        <div
          ref={popupRef}
          className="absolute bottom-[72px] md:bottom-[80px] right-0 w-[280px] bg-[#1a1a1a] border border-[#00f3ff] rounded-xl p-5 shadow-[0_0_30px_rgba(0,243,255,0.15)]"
          style={{
            animation: 'chatPopupIn 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards',
          }}
        >
          <button
            onClick={handleClosePopup}
            className="absolute top-3 right-3 text-[#6a6a6a] hover:text-white transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
          <p className="font-inter text-base text-white leading-relaxed pr-4">
            Здравствуйте! Нужна помощь с проектом?
          </p>
          <button
            onClick={() => {
              const el = document.getElementById('contacts')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
              setPopupOpen(false)
            }}
            className="mt-4 font-inter text-[13px] font-semibold tracking-[0.06em] uppercase bg-[#ff5500] text-white px-5 py-2.5 rounded hover:bg-[#e64d00] hover:shadow-[0_0_24px_rgba(255,85,0,0.4)] transition-all duration-300"
          >
            НАПИСАТЬ НАМ
          </button>
        </div>
      )}

      {/* Chat Bubble */}
      <button
        onClick={handleBubbleClick}
        className={`w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 ${
          visible ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}
        style={{
          background: 'linear-gradient(135deg, #00f3ff, #0099aa)',
          boxShadow: popupOpen
            ? '0 6px 30px rgba(0, 243, 255, 0.6)'
            : '0 4px 20px rgba(0, 243, 255, 0.4)',
          animation: visible
            ? 'chatBubbleBounce 600ms cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards, chatFloat 3s ease-in-out infinite 600ms'
            : 'none',
        }}
        aria-label="Chat assistant"
      >
        <MessageCircle size={24} className="text-white" />
      </button>

      <style>{`
        @keyframes chatBubbleBounce {
          0% { transform: scale(0); }
          100% { transform: scale(1); }
        }
        @keyframes chatFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes chatPopupIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

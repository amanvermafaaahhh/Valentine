'use client'

import { useState, useRef, useEffect } from 'react'

export default function ValentinePage() {
  const [yesClicked, setYesClicked] = useState(false)
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef<HTMLButtonElement>(null)
  const buttonsContainerRef = useRef<HTMLDivElement>(null)

  // Initialize button position
  useEffect(() => {
    if (yesClicked || !buttonsContainerRef.current) return
    
    // Set initial position relative to the buttons container
    const containerRect = buttonsContainerRef.current.getBoundingClientRect()
    setNoPosition({ 
      x: containerRect.width / 2 + 100, 
      y: containerRect.height / 2 
    })
  }, [yesClicked])

  useEffect(() => {
    if (yesClicked) return

    const moveButtonAway = (e: MouseEvent) => {
      if (!noButtonRef.current || !buttonsContainerRef.current) return
      
      const buttonRect = noButtonRef.current.getBoundingClientRect()
      const buttonCenterX = buttonRect.left + buttonRect.width / 2
      const buttonCenterY = buttonRect.top + buttonRect.height / 2
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - buttonCenterX, 2) + 
        Math.pow(e.clientY - buttonCenterY, 2)
      )
      
      // If cursor is within 250px of the button, move it away immediately
      if (distance < 250) {
        const containerRect = buttonsContainerRef.current.getBoundingClientRect()
        const viewportWidth = window.innerWidth
        const viewportHeight = window.innerHeight
        
        // Calculate safe boundaries (keeping button fully visible)
        const buttonWidth = buttonRect.width
        const buttonHeight = buttonRect.height
        const padding = 20 // padding from edges
        
        // Calculate angle away from cursor
        const angle = Math.atan2(
          buttonCenterY - e.clientY,
          buttonCenterX - e.clientX
        )
        
        // Move much further away (300-400px) to prevent hover
        const moveDistance = 350
        let newX = buttonCenterX + Math.cos(angle) * moveDistance
        let newY = buttonCenterY + Math.sin(angle) * moveDistance
        
        // If still too close, move to opposite side of screen
        const newDistance = Math.sqrt(
          Math.pow(e.clientX - newX, 2) + 
          Math.pow(e.clientY - newY, 2)
        )
        
        if (newDistance < 200) {
          // Move to opposite corner/area
          newX = e.clientX < viewportWidth / 2 
            ? viewportWidth - buttonWidth - padding 
            : padding
          newY = e.clientY < viewportHeight / 2 
            ? viewportHeight - buttonHeight - padding 
            : padding
        }
        
        // Ensure button stays within viewport bounds
        newX = Math.max(padding, Math.min(viewportWidth - buttonWidth - padding, newX))
        newY = Math.max(padding, Math.min(viewportHeight - buttonHeight - padding, newY))
        
        // Convert to relative position within container
        const relativeX = newX - containerRect.left
        const relativeY = newY - containerRect.top
        
        setNoPosition({ 
          x: Math.max(0, Math.min(containerRect.width - buttonWidth, relativeX)),
          y: Math.max(0, Math.min(containerRect.height - buttonHeight, relativeY))
        })
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      moveButtonAway(e)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [yesClicked])

  const handleYesClick = () => {
    setYesClicked(true)
  }

  if (yesClicked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300 p-4">
        <div className="text-center animate-fade-in">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold text-rose-600 mb-4 animate-bounce-slow text-shadow-lg">
              YAY! 🎉💕
            </h1>
            <p className="text-2xl md:text-4xl text-pink-700 font-semibold mb-8">
              You made me the happiest person! 💗
              <br />
              I love you so much ! 🥰
              <br />
              My forever valentine! 🌹
            </p>
          </div>
          
          {/* Place your celebration photo here */}
          <div className="relative inline-block">
            <div className="absolute -inset-4 bg-pink-400 rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <div className="w-96 h-96 bg-gradient-to-br from-pink-200 to-rose-300 rounded-2xl flex items-center justify-center">
                {/* Replace this div with your image */}
                <img 
                  src="/celebration-photo.jpg" 
                  alt="Celebration" 
                  className="w-full h-full object-cover rounded-2xl"
                  onError={(e) => {
                    // Fallback if image doesn't exist
                    e.currentTarget.style.display = 'none'
                    const parent = e.currentTarget.parentElement
                    if (parent) {
                      parent.innerHTML = `
                        <div class="flex flex-col items-center justify-center h-full">
                          <div class="text-6xl mb-4">🎉💕🎊</div>
                          <p class="text-xl text-pink-700 font-semibold">Place your photo here!</p>
                          <p class="text-sm text-pink-600 mt-2">(Save as: public/celebration-photo.jpg)</p>
                        </div>
                      `
                    }
                  }}
                />
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-4xl animate-bounce-slow">
          ❤️‍🔥🫶🏻✨🥳
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 p-4 relative overflow-hidden"
    >
      {/* Animated background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center">
        {/* Teddy Bear */}
        <div className="mb-8 animate-float">
          <div className="text-9xl md:text-[12rem] filter drop-shadow-2xl">
            🧸
          </div>
        </div>

        {/* Question */}
        <h1 className="text-4xl md:text-6xl font-bold text-rose-600 mb-12 text-shadow-lg animate-pulse-slow">
          Will you be my Valentine? 💕
        </h1>

        {/* Buttons */}
        <div 
          ref={buttonsContainerRef}
          className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center relative w-full min-h-[200px]"
        >
          {/* Yes Button */}
          <button
            onClick={handleYesClick}
            className="px-12 py-6 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-2xl md:text-3xl font-bold rounded-full shadow-2xl transform hover:scale-110 active:scale-95 transition-all duration-200 hover:shadow-pink-500/50 z-20 relative"
          >
            Yes! 💖
          </button>

          {/* No Button - This one moves */}
          <button
            ref={noButtonRef}
            style={{
              position: 'absolute',
              left: `${noPosition.x}px`,
              top: `${noPosition.y}px`,
              transition: 'left 0.1s linear, top 0.1s linear',
              pointerEvents: 'auto',
            }}
            className="px-12 py-6 bg-gradient-to-r from-gray-400 to-gray-500 text-white text-2xl md:text-3xl font-bold rounded-full shadow-xl z-10 cursor-not-allowed opacity-80"
            onMouseEnter={(e) => {
              // Emergency escape - move to random position immediately
              const viewportWidth = window.innerWidth
              const viewportHeight = window.innerHeight
              const buttonRect = e.currentTarget.getBoundingClientRect()
              const buttonWidth = buttonRect.width
              const buttonHeight = buttonRect.height
              const padding = 20
              
              if (buttonsContainerRef.current) {
                const containerRect = buttonsContainerRef.current.getBoundingClientRect()
                
                // Generate random position far from current mouse position
                const mouseX = e.clientX
                const mouseY = e.clientY
                
                // Try to place on opposite side of screen from cursor
                let randomX = mouseX < viewportWidth / 2 
                  ? Math.random() * (viewportWidth * 0.5) + viewportWidth * 0.5
                  : Math.random() * (viewportWidth * 0.5)
                let randomY = mouseY < viewportHeight / 2 
                  ? Math.random() * (viewportHeight * 0.5) + viewportHeight * 0.5
                  : Math.random() * (viewportHeight * 0.5)
                
                // Ensure within bounds
                randomX = Math.max(padding, Math.min(viewportWidth - buttonWidth - padding, randomX))
                randomY = Math.max(padding, Math.min(viewportHeight - buttonHeight - padding, randomY))
                
                // Convert to relative position
                const relativeX = randomX - containerRect.left
                const relativeY = randomY - containerRect.top
                
                setNoPosition({ 
                  x: Math.max(0, Math.min(containerRect.width - buttonWidth, relativeX)),
                  y: Math.max(0, Math.min(containerRect.height - buttonHeight, relativeY))
                })
              }
            }}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              // Move button away on click attempt - jump to opposite side
              const viewportWidth = window.innerWidth
              const viewportHeight = window.innerHeight
              const buttonRect = e.currentTarget.getBoundingClientRect()
              const buttonWidth = buttonRect.width
              const buttonHeight = buttonRect.height
              const padding = 20
              
              if (buttonsContainerRef.current) {
                const containerRect = buttonsContainerRef.current.getBoundingClientRect()
                const mouseX = e.clientX
                const mouseY = e.clientY
                
                // Jump to opposite corner from cursor
                let randomX = mouseX < viewportWidth / 2 
                  ? viewportWidth - buttonWidth - padding
                  : padding
                let randomY = mouseY < viewportHeight / 2 
                  ? viewportHeight - buttonHeight - padding
                  : padding
                
                // Convert to relative position
                const relativeX = randomX - containerRect.left
                const relativeY = randomY - containerRect.top
                
                setNoPosition({ 
                  x: Math.max(0, Math.min(containerRect.width - buttonWidth, relativeX)),
                  y: Math.max(0, Math.min(containerRect.height - buttonHeight, relativeY))
                })
              }
            }}
          >
            No 😢
          </button>
        </div>
      </div>
    </div>
  )
}

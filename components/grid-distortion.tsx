"use client"

import { useRef, useEffect } from "react"
import "./grid-distortion.css"

interface GridDistortionProps {
  imageSrc: string
  className?: string
}

export default function GridDistortion({ imageSrc, className = "" }: GridDistortionProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current

    container.innerHTML = ""
    container.style.backgroundImage = `url(${imageSrc})`
    container.style.backgroundSize = "cover"
    container.style.backgroundPosition = "center"

    const handleResize = () => {
      container.style.width = "100%"
      container.style.height = "100%"
    }

    window.addEventListener("resize", handleResize)

    handleResize()

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [imageSrc])

  return (
    <div
      ref={containerRef}
      className={`distortion-container ${className}`}
      style={{
        width: "100%",
        height: "100%",
        minWidth: "0",
        minHeight: "0",
        backgroundImage: `url(${imageSrc})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
  )
}

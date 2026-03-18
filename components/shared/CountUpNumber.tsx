"use client"
import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

interface CountUpNumberProps {
    end: number
    duration?: number
    prefix?: string
    suffix?: string
    decimals?: number
    className?: string
}

export function CountUpNumber({
    end,
    duration = 2000,
    prefix = "",
    suffix = "",
    decimals = 0,
    className = "",
}: CountUpNumberProps) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return
        let startTime: number
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * end * Math.pow(10, decimals)) / Math.pow(10, decimals))
            if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
    }, [isInView, end, duration, decimals])

    return (
        <span ref={ref} className={className}>
            {prefix}{count.toLocaleString("en-IN")}{suffix}
        </span>
    )
}

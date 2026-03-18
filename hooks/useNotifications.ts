"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase"
import { useSession } from "next-auth/react"

export function useNotifications() {
    const { data: session } = useSession()
    const [notifications, setNotifications] = useState<any[]>([])
    const [unreadCount, setUnreadCount] = useState(0)
    const supabase = createClient()

    useEffect(() => {
        if (!session?.user?.id) return

        // Fetch existing notifications
        const fetchNotifications = async () => {
            const res = await fetch("/api/notifications")
            const data = await res.json()
            setNotifications(data.notifications)
            setUnreadCount(data.unreadCount)
        }
        fetchNotifications()

        // Subscribe to real-time updates
        const channel = supabase
            .channel("notifications")
            .on(
                "postgres_changes",
                {
                    event: "INSERT",
                    schema: "public",
                    table: "Notification",
                    filter: `userId=eq.${session.user.id}`,
                },
                (payload) => {
                    setNotifications((prev) => [payload.new, ...prev])
                    setUnreadCount((prev) => prev + 1)
                    // Play notification sound
                    const audio = new Audio("/notification.mp3")
                    audio.volume = 0.3
                    audio.play().catch(() => { })
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [session?.user?.id])

    const markAsRead = async (id: string) => {
        await fetch(`/api/notifications/${id}/read`, { method: "PATCH" })
        setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
        )
        setUnreadCount((prev) => Math.max(0, prev - 1))
    }

    const markAllAsRead = async () => {
        await fetch("/api/notifications/read-all", { method: "PATCH" })
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
        setUnreadCount(0)
    }

    return { notifications, unreadCount, markAsRead, markAllAsRead }
}

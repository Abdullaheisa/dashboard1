"use client";

import { useState, useCallback } from "react";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "blog" | "system";
  timestamp: string;
  isRead: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", title: "New Booking", message: "Ahmed Hassan booked a Toyota Camry for 7 days", type: "booking", timestamp: "2 mins ago", isRead: false },
  { id: "2", title: "New Booking", message: "Sara Khalid booked a BMW X5 in Dubai", type: "booking", timestamp: "15 mins ago", isRead: false },
  { id: "3", title: "Blog Interaction", message: "Your post 'Daily vs Monthly...' received 5 new comments", type: "blog", timestamp: "1 hour ago", isRead: false },
  { id: "4", title: "Blog Scheduled", message: "Post 'Best Car Rental in Dubai' is scheduled for May 10", type: "blog", timestamp: "3 hours ago", isRead: true },
  { id: "5", title: "System Update", message: "Dashboard has been updated to v2.0", type: "system", timestamp: "1 day ago", isRead: true },
];

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  const addNotification = useCallback((notification: Omit<Notification, "id" | "isRead">) => {
    const newNotif: Notification = {
      ...notification,
      id: Date.now().toString(),
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  return { notifications, unreadCount, markAsRead, markAllAsRead, addNotification };
}

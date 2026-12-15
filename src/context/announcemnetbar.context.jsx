import { createContext, useState, useEffect, useMemo } from "react";

export const AnnouncementContext = createContext({
  Announcement: [],
  setAnnouncement: () => {},
});

export default function AnnouncementProvider({ children }) {
  const [Announcement, setAnnouncement] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchAnnouncement = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/v1/announcementbar/get`
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to fetch announcement");
        }

        setAnnouncement(data.announcementBar || []);
      } catch (error) {
        console.error("Announcement fetch error:", error);
        setAnnouncement([]);
      }
    };

    fetchAnnouncement();
  }, [API_URL]);

  const value = useMemo(
    () => ({
      Announcement,
      setAnnouncement,
    }),
    [Announcement]
  );

  return (
    <AnnouncementContext.Provider value={value}>
      {children}
    </AnnouncementContext.Provider>
  );
}

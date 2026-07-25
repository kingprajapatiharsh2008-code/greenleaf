export interface OpeningStatus {
  isOpen: boolean;
  statusText: string;
  nextChangeText: string;
}

export function getStoreStatus(nowDate: Date = new Date()): OpeningStatus {
  const day = nowDate.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const hours = nowDate.getHours();
  const minutes = nowDate.getMinutes();
  const currentTimeInMinutes = hours * 60 + minutes;

  // Schedules in minutes from midnight
  // Mon-Thu: 7:00 AM (420) - 8:00 PM (1200)
  // Fri: 7:00 AM (420) - 9:00 PM (1260)
  // Sat: 8:00 AM (480) - 9:00 PM (1260)
  // Sun: 8:00 AM (480) - 7:00 PM (1140)

  let openTime = 420; // 7:00 AM
  let closeTime = 1200; // 8:00 PM

  if (day === 0) {
    // Sunday
    openTime = 480; // 8:00 AM
    closeTime = 1140; // 7:00 PM
  } else if (day === 5) {
    // Friday
    openTime = 420; // 7:00 AM
    closeTime = 1260; // 9:00 PM
  } else if (day === 6) {
    // Saturday
    openTime = 480; // 8:00 AM
    closeTime = 1260; // 9:00 PM
  }

  const isOpen = currentTimeInMinutes >= openTime && currentTimeInMinutes < closeTime;

  function formatMinutes(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const formattedHour = h % 12 === 0 ? 12 : h % 12;
    const formattedMins = m < 10 ? `0${m}` : m;
    return `${formattedHour}:${formattedMins} ${ampm}`;
  }

  if (isOpen) {
    return {
      isOpen: true,
      statusText: 'Open Now',
      nextChangeText: `Closes today at ${formatMinutes(closeTime)}`,
    };
  } else {
    return {
      isOpen: false,
      statusText: 'Closed Now',
      nextChangeText: currentTimeInMinutes < openTime
        ? `Opens today at ${formatMinutes(openTime)}`
        : 'Opens tomorrow at 7:00 AM',
    };
  }
}

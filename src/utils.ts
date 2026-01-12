export const formatTime = (seconds: number) => {
  if (!seconds || seconds < 0) return '0:00';
  const date = new Date(seconds * 1000);
  return date.toISOString().substr(14, 5);
};

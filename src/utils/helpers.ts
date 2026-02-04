export const formatTimestamp = (value: string) => {
  const date = new Date(value);
  return date.toLocaleString();
};

export const truncate = (value: string, maxLength = 120) => {
  if (value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, maxLength)}…`;
};

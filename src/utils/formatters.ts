export const formatWebsiteUrl = (website: string): string => {
  if (!website) {
    return '';
  }

  return website.startsWith('http') ? website : `https://${website}`;
};

export const initials = (name: string): string => {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
};

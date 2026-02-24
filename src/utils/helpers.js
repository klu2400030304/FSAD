export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const truncate = (str, length = 100) => {
  return str.length > length ? str.substring(0, length) + '...' : str;
};

export const getImageUrl = (imagePath) => {
  return imagePath.startsWith('http') ? imagePath : `/images/${imagePath}`;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};
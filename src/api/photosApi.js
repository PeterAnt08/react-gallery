const BASE_URL = "https://picsum.photos/v2/list";

export const fetchPhotos = async (page = 1, limit = 4) => {
  try {
    const response = await fetch(`${BASE_URL}?page=${page}&limit=${limit}`);

    if (!response.ok) {
      throw new Error("Помилка при отриманні даних");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API error:", error);
    return [];
  }
};
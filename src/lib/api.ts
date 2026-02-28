const API_BASE_URL = 'http://localhost:8000';

export async function fetchPets(category?: string) {
  const url = category && category !== 'all' 
    ? `${API_BASE_URL}/pets?category=${category}`
    : `${API_BASE_URL}/pets`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch pets');
  return response.json();
}

export async function fetchPetById(id: string) {
  const response = await fetch(`${API_BASE_URL}/pets/${id}`);
  if (!response.ok) throw new Error('Failed to fetch pet details');
  return response.json();
}

export async function fetchMessages() {
  const response = await fetch(`${API_BASE_URL}/messages`);
  if (!response.ok) throw new Error('Failed to fetch messages');
  return response.json();
}

export async function fetchUserProfile() {
  const response = await fetch(`${API_BASE_URL}/profile`);
  if (!response.ok) throw new Error('Failed to fetch user profile');
  return response.json();
}

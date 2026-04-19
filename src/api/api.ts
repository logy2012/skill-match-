const BASE_URL = "http://localhost:5000";

// Get Applications
export const getApplications = async () => {
  const res = await fetch(`${BASE_URL}/applications`);

  if (!res.ok) {
    throw new Error("Failed to fetch applications");
  }

  return res.json();
}


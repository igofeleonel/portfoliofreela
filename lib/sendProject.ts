// utils/sendProject.ts

export async function sendProject(data: {
  title: string;
  category: string;
  description: string;
}) {
  const response = await fetch("/api/send-project", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();
  return result;
}

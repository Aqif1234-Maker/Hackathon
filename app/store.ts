let complaints: any[] = [];

export const addComplaint = (data: any) => {
  const newComplaint = {
    id: Date.now(),
    text: data.text,
    image: data.image,
    status: "Pending",
  };
  complaints.push(newComplaint);
};

export const getComplaints = () => {
  return complaints;
};

export const resolveComplaint = (id: number) => {
  complaints = complaints.map(c =>
    c.id === id ? { ...c, status: "Resolved" } : c
  );
};

// ✅ ADD THIS HERE
export const getUserComplaints = () => {
  return complaints;
};
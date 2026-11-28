
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getEvents = async () => {
  const response = await API.get("/events");
  return response.data;
};

export const getEventById = async (id) => {
  const response = await API.get(`/events/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await API.post("/events", eventData);
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await API.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await API.delete(`/events/${id}`);
  return response.data;
};

export const registerForEvent = async (registrationData) => {
  const response = await API.post("/registrations", registrationData);
  return response.data;
};

export const getMyRegistrations = async (email) => {
  const response = await API.get("/registrations/my", {
    params: { email },
  });
  return response.data;
};

export const cancelRegistration = async (id) => {
  const response = await API.patch(`/registrations/${id}/cancel`);
  return response.data;
};

export const getAllRegistrations = async () => {
  const response = await API.get("/registrations");
  return response.data;
};

export default API;

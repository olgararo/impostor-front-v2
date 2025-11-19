import {api} from '../api/Client.js'

export async function getCategories() {
  const res = await api.get("/words/categories");
  return res.data;
}

export async function getRandomWord(category: string) {
  const res = await api.post("/words/random", { category });
  return res.data;
}
import axios from "axios"
const baseUrl = "/api/cards"

const getAll = async () => {
  const response = await axios.get(baseUrl)
  return response.data
}

const create = async newCard => {
  const response = await axios.post(baseUrl, newCard)
  return response.data
}

const deleteCard = async id => {
  await axios.delete(`${baseUrl}/${id}`)
}

export default { getAll, create, deleteCard }

import axios from "axios"
const baseUrl = "/api/cards"

let config = null

const setConfig = newToken => {
  const token = `Bearer ${newToken}`
  config = {
    headers: { Authorization: token },
  }
}

const getAll = async () => {
  const response = await axios.get(baseUrl, config)
  return response.data
}

const create = async newCard => {
  const response = await axios.post(baseUrl, newCard, config)
  return response.data
}

export default { setConfig, getAll, create }

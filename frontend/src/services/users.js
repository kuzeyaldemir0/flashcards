import axios from "axios"
const baseUrl = "/api/users"

const signup = async ({ name, email, password }) => {
  const response = await axios.post(baseUrl, { name, email, password })
  return response.data
}

export default { signup }

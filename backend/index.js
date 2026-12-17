const config = require("./utils/config")
const app = require("./app")
const connectToDatabase = require("./utils/db")

const startServer = async () => {
  try {
    await connectToDatabase()

    app.listen(config.PORT, () => {
      console.log(`Server running on port ${config.PORT}`)
    })
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

startServer()

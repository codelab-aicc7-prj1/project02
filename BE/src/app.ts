import { Request, Response, NextFunction, Application } from "express"
const express = require("express")
const app: Application = express()

const userRouter = require("./routes/userRouter")

app.listen(3000, () => console.log("http://127.0.0.1:3000"))

app.use(express.json())

app.get("/health", (req: Request, res: Response) => {
  const msg: string = "Hello TypeScript1111"
  res.json({ msg })
})

app.use("/user", userRouter)

import { Request, Response, NextFunction, Application } from "express"
const express = require("express")

const router = express.Router()

type UserType = {
  id: number
  name: string
}

router.get("/", (req: Request, res: Response) => {
  const users: UserType[] = [
    { id: 1, name: "홍길동" },
    { id: 2, name: "홍길순" },
  ]
  res.json({ status: "OK", data: { users } })
})

module.exports = router

const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const router = express.Router()
const User = require('../models/user')
const { JsonWebTokenError } = require('jsonwebtoken')

router.post('/sign-up', async (req, res) => {
  try {
    const { username, password } = req.body
    // make sure the user does not exist
    const userInDatabase = await User.findOne({ username })

    if (userInDatabase) {
      return res.status(409).json({ err: 'Username or Password is invalid' })
    }

    // take the password and encrypt in some way.
    const hashPassword = bcrypt.hashSync(password, 10)
    req.body.password = hashPassword
    const user = await User.create(req.body)

    const payload = {
      username: user.username,
      id: user.id
    }
    const token = jwt.sign({ payload }, process.env.JWT_SECRET)


    res.status(200).json({ token })
  } catch (error) {
    console.log(error)
  }
})

module.exports = router

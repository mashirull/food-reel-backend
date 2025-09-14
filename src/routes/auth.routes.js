const express = require("express");
const authController =  require('../controllers/auth.controllers')

const router =  express.Router();

router.post('/user/register', authController.newUserRegister)
router.post('/user/login' ,authController.userLogin )
router.get('/user/logout' , authController.userLogout)


module.exports = router

var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;
const User = require("../models/User");
router.post("/", async (req,res)=>{

  const user = new User(req.body);

  await user.save();

  res.json(user);

});
router.get("/", async (req,res)=>{

  const username = req.query.username;

  let filter = {};

  if(username){
    filter.username = {
      $regex:username,
      $options:"i"
    };
  }

  const users = await User.find(filter).populate("role");

  res.json(users);

});
router.get("/:id", async (req,res)=>{

  const user = await User.findById(req.params.id);

  res.json(user);

});
router.put("/:id", async (req,res)=>{

  const user = await User.findByIdAndUpdate(

    req.params.id,
    req.body,
    {new:true}

  );

  res.json(user);

});
router.delete("/:id", async (req,res)=>{

  const user = await User.findByIdAndUpdate(

    req.params.id,
    {status:false},
    {new:true}

  );

  res.json(user);

});
router.post("/enable", async (req,res)=>{

  const {email,username} = req.body;

  const user = await User.findOne({
    email:email,
    username:username
  });

  if(!user){
    return res.json({message:"User not found"});
  }

  user.status = true;

  await user.save();

  res.json(user);

});
router.post("/disable", async (req,res)=>{

  const {email,username} = req.body;

  const user = await User.findOne({
    email:email,
    username:username
  });

  if(!user){
    return res.json({message:"User not found"});
  }

  user.status = false;

  await user.save();

  res.json(user);

});
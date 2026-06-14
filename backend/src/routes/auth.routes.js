const userModel=require("./src/models/user.model");
const router=express.Router();
router.get("/userlogin",(req,res)=>{
const{fullname,email,password}=req.body;
})
module.exports=router
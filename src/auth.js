const adminAuth=(req,res,next)=>{
    const token="xyz";
    const isAdminTrue=token==="xyz";
    if(!isAdminTrue)
    {
        res.send("bad request ")
    }
    else{
        next();
    }
}
module.exports={adminAuth};
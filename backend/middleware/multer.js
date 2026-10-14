import multer from 'multer'

let num=0;
const storage = multer.diskStorage({
    destination: function (req, file, callback) {
        callback(null, "uploads/");
    },
    filename:function(req,file,callback){
        callback(null,file.originalname)
        num=1
        console.log("file is ",file.originalname)
    }
    
})
if(num==1)
    {
        console.log("file is ")
    }


const upload = multer({storage})

export default upload
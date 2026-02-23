import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
  
    cb(null, "public/uploads");
  },
  filename: (req, file, cb) => {
    const suffix = Date.now();
    cb(null, suffix + '- ' + file.originalname);
  }
});

const upload = multer({ storage });
export default upload;
import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./public");
  },
  filename: (req, file, cb) => {
    const regex = /\s+/g;
    cb(null, `${Date.now()}_${file.originalname.replace(regex, "_")}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG, and WEBP images are allowed!"), false);
  }
};
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 25 * 1024 * 1024,
    files: 1,
    fields: 2,
    fieldNestingDepth: 1,
  },
});

const uploadprofilePic = upload.single("avatar");

export default uploadprofilePic;

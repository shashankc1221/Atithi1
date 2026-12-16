
import jwt from "jsonwebtoken";

export const protect = async (
  req,
  res,
  next
) => {
  try {
    const authHeader =
      req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith(
        "Bearer "
      )
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Authentication required",
      });
    }

    const token =
      authHeader.split(" ")[1];

    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );
      console.log("Decoded JWT:", decoded);

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        "Invalid or expired token",
    });
  }
};

// export const authorize =
//   (...roles) =>
//   (req, res, next) => {
//     if (
//       !req.user ||
//       !roles.includes(req.user.role)
//     ) {
//       return res.status(403).json({
//         success: false,
//         message:
//           "You are not authorized to perform this action",
//       });
//     }

//     next();
//   };


export const authorize =
  (...roles) =>
  (req, res, next) => {

    console.log("Allowed roles:", roles);
    console.log("User role:", req.user?.role);

    if (
      !req.user ||
      !roles.includes(req.user.role)
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to perform this action",
      });
    }

    next();
};
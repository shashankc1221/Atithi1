// export const notFoundHandler =
//   (req, res) => {
//     return res.status(404).json({
//       success: false,

//       message:
//         `Route not found: ${req.method} ${req.originalUrl}`,
//     });
//   };

// export const errorHandler =
//   (
//     error,
//     req,
//     res,
//     next
//   ) => {
//     console.error(
//       error
//     );

//     const statusCode =
//       error.statusCode ||
//       500;

//     const message =
//       error.message ||
//       "Internal server error.";

//     return res
//       .status(statusCode)
//       .json({
//         success: false,

//         message,

//         ...(process.env.NODE_ENV !==
//           "production" && {
//           stack:
//             error.stack,
//         }),
//       });
//   };


export const notFoundHandler =
  (req, res) => {
    return res.status(404).json({
      success: false,

      message:
        `Route not found: ${req.method} ${req.originalUrl}`,
    });
  };

export const errorHandler =
  (
    error,
    req,
    res,
    next
  ) => {
    console.error(
      error
    );

    const statusCode =
      error.statusCode ||
      500;

    const message =
      error.message ||
      "Internal server error.";

    return res
      .status(statusCode)
      .json({
        success: false,

        message,

        ...(process.env.NODE_ENV !==
          "production" && {
          stack:
            error.stack,
        }),
      });
  };
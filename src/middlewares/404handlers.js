export const notFound = (req, res, next) => {
    const error = new Error ("pagenot Found");
    res.status(404);
    next(error);
};
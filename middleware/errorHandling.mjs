export default function errHandling(err, req, res, next) {
    res.status(500).send(err.message);
}

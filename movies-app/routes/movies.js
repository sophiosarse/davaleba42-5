var express = require('express');
var router = express.Router();

/* GET movies page. */
router.get('/', function(req, res, next) {

    const movies = [
        {
            name: "Inception",
            genre: "Sci-Fi",
            year: 2010,
            rating: 8.8,
            image: "https://m.media-amazon.com/images/I/51s+FYHpwFL._AC_.jpg"
        },
        {
            name: "The Dark Knight",
            genre: "Action",
            year: 2008,
            rating: 9.0,
            image: "https://m.media-amazon.com/images/I/51K8ouYrHeL._AC_.jpg"
        },
        {
            name: "Interstellar",
            genre: "Sci-Fi",
            year: 2014,
            rating: 8.6,
            image: "https://m.media-amazon.com/images/I/71nDQ0Sh1AL._AC_SY679_.jpg"
        },
        {
            name: "The Matrix",
            genre: "Sci-Fi",
            year: 1999,
            rating: 8.7,
            image: "https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg"
        },
        {
            name: "Joker",
            genre: "Drama",
            year: 2019,
            rating: 8.5,
            image: "https://m.media-amazon.com/images/I/71p+xeL6OLL._AC_SY679_.jpg"
        }
    ];

    res.render('movies', { movies });
});

module.exports = router;
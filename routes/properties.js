import express from "express"
const router = express.Router()

// Temporary in-memory database
let properties = [
    { id: 1, title: "Luxury Apartment", location: "Mumbai", price: 5000, type: "apartment", dateListed: "2025-08-01"},
    { id: 2, title: "Hiranandani Apartment", location: "Banglore", price: 3000, type: "house", dateListed: "2025-08-01"},
    { id: 3, title: "Pose Garden", location: "Chennai", price: 1000, type: "flat", dateListed: "2025-08-01"},
]

// CREATE (POST)
router.post("/", (req, res) => {
    const newProperty = {
        id: properties.length + 1,
        ...req.body
    }
    properties.push(newProperty);
    res.status(201).json(newProperty)
})

// READ ALL with filtering, sorting, and pagination

router.get("/", (req, res) => {
    let results = [...properties]

    // Filtering
    const {location, minPrice, maxPrice, type, sort, page = 1, limit = 5} = req.query

    if(location){
        results = results.filter(p => p.location.toLowerCase() === location.toLowerCase())
    }
    if(minPrice){
        results = results.filter(p => p.price >= Number(minPrice));
    }
    if(maxPrice){
        results = results.filter(p => p.price <= Number(maxPrice));
    }
    if(type){
        results = results.filter(p => p.type.toLowerCase() === type.toLowerCase() )
    }

    // Sorting
    if (sort){
        results.sort((a, b) => {
            if (a[sort] < b[sort]) return -1;
            if (a[sort] > b[sort]) return 1;
            return 0;
        })
    }

    // Pagination
    const start = (page - 1) * limit
    const end = start + Number(limit)
    const paginatedResults = results.slice(start, end);

    res.json({
        total: results.length,
        page: Number(page),
        limit: Number(limit),
        data: paginatedResults
    });

})

// READ ONE
router.get("/:id", (req, res) => {
    const property = properties.find(p => p.id === Number(req.params.id))
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
    }
    res.json(property);
})

// UPDATE (PUT/PATCH)
router.patch("/:id", (req, res) => {
    const property = properties.find(p => p.id === Number(req.params.id));
    if (!property) {
        return res.status(404).json({ message: "Property not found" });
    }
    Object.assign(property, req.body);
    res.json(property);
});

// DELETE
router.delete("/:id", (req, res) => {
    properties = properties.filter(p => p.id !== Number(req.params.id));
    res.json({ message: "Property deleted" });
});

export default router;


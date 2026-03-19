// routes/seed.routes.js
// A utility to populate the database with the initial designs.

const express = require('express');
const router = express.Router();
const Design = require('../models/design.model.js');

// This is the same data from your original script.js file
const designsData = [
    { id: 1, name: 'Minimalist Haven', category: 'Living Room', image: 'https://i.pinimg.com/originals/33/bc/fa/33bcfa4a381d0000eac00d551e6acc1e.jpg', materials: 'Oak Wood Flooring, Concrete Walls, Linen Curtains', dimensions: '20ft x 15ft', cost: 'Rs.155,000' },
    { id: 2, name: 'Urban Chic Lounge', category: 'Living Room',image:'https://i.pinimg.com/1200x/32/0c/24/320c24b919b7e8e00cc2647414d396bf.jpg', materials: 'Exposed Brick, Polished Metal Accents, Leather Sofa', dimensions: '18ft x 16ft', cost: 'Rs.220,000' },
    { id: 3, name: 'Serene Slumber', category: 'Bedroom', image: 'https://i.pinimg.com/736x/ec/1f/b7/ec1fb738b1e9f11c8db4c8af706a1e0f.jpg', materials: 'Plush Carpeting, Mahogany Bed Frame, Silk Sheets', dimensions: '14ft x 14ft', cost: 'Rs.125,500' },
    { id: 4, name: 'Modern Culinary Hub', category: 'Kitchen', image: 'https://i.pinimg.com/1200x/80/d5/93/80d593ec06a9966dbcf50ba89587fa72.jpg', materials: 'Quartz Countertops, Stainless Steel Appliances, Maple Cabinets', dimensions: '12ft x 10ft', cost: 'Rs.288,000' },
    { id: 5, name: 'Spa Retreat', category: 'Washroom', image: 'https://i.pinimg.com/1200x/0b/0f/7e/0b0f7ee3e1a18b36425f5807642c2cc1.jpg', materials: 'Marble Tiles, Glass Shower, Teak Wood Vanity', dimensions: '8ft x 10ft', cost: 'Rs.180,000' },
    { id: 6, name: 'Sky Garden Oasis', category: 'Balcony', image: 'https://i.pinimg.com/1200x/23/be/a7/23bea7de8c74a3589159edf512db318e.jpg', materials: 'Composite Decking, Vertical Garden Panels, Wrought Iron Railing', dimensions: '15ft x 6ft', cost: 'Rs.40,000' },
    { id: 7, name: 'Lush Paradise', category: 'Garden', image: 'https://i.pinimg.com/1200x/e7/d9/d5/e7d9d5aba4d413845f5d0b2aff1ee990.jpg', materials: 'Natural Stone Path, Perennial Flowers, Oak Bench', dimensions: '40ft x 30ft', cost: 'Rs.35,000' },
    { id: 8, name: 'Ergonomic Workstation', category: 'Furniture', image: 'https://i.pinimg.com/736x/1d/b5/d3/1db5d3c964425410712d2994b4c023a0.jpg', materials: 'Solid Walnut Desk, Ergonomic Mesh Chair', dimensions: 'Desk: 60in x 30in', cost: 'Rs.2,500' },
    { id: 9, name: 'Contemporary Villa', category: 'Building', image: 'https://i.pinimg.com/736x/03/14/ea/0314ea771447c2439acbdf0c7271cdb0.jpg', materials: 'Stucco Exterior, Large Glass Windows, Steel Beams', dimensions: '4000 sq ft', cost: 'Rs.650,000' },
    { id: 10, name: 'Rustic Farmhouse', category: 'Building', image: 'https://i.pinimg.com/736x/ac/4b/f6/ac4bf6ed0757a309eba1b6848a0e5798.jpg', materials: 'Reclaimed Wood Siding, Stone Foundation, Metal Roof', dimensions: '3200 sq ft', cost: 'Rs.575,000' },
    { id: 11, name: 'Chef\'s Dream Kitchen', category: 'Kitchen', image: 'https://i.pinimg.com/1200x/b6/1a/a2/b61aa231c95dad5bc33431e5243352db.jpg', materials: 'Granite Island, Gas Range, Subway Tile Backsplash', dimensions: '15ft x 13ft', cost: 'Rs.45,000' },
    { id: 12, name: 'Bohemian Dream Loft', category: 'Bedroom', image: 'https://i.pinimg.com/1200x/88/46/e1/8846e16d4307748f3d2fa86e59c4c5c4.jpg', materials: 'Reclaimed Wood Headboard, Macrame Wall Hangings, Bamboo Flooring', dimensions: '16ft x 15ft', cost: 'Rs.17,000' }
];

router.post('/', async (req, res) => {
    try {
        // Clear existing designs to avoid duplicates
        await Design.deleteMany({});
        // Insert the new data
        const createdDesigns = await Design.insertMany(designsData);
        res.status(201).json(createdDesigns);
    } catch (error) {
        res.status(500).json({ message: "Error seeding database", error: error.message });
    }
});

module.exports = router;

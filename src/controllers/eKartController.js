const User = require("../models/User");
const Order = require("../models/Order");


// 1. Basic Matching and Projection
// Get users in a specific location (or default to a common one)
exports.getMatchProject = async (req, res) => {
    try {
        const pipelines = [
            {
                $match: {
                    age: {
                        $gt: 25,
                    },
                },
            },
            {
                $limit: 10,
            },
            {
                $project: {
                    _id: 0,
                    name: 1,
                    age: 1,
                    email: 1,
                    location: 1,
                },
            },
            {
                $sort: {
                    age: 1,
                },
            },
        ];
        const results = await User.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getRevenueByCategory = async (req, res) => {
    try {
        const pipelines = [
            {
                $match: { status: "completed" },
            },
            {
                $unwind: "$items",
            },
            {
                $lookup: {
                    from: "products",
                    localField: "items.productId",
                    foreignField: "_id",
                    as: "product",
                },
            },
            {
                $unwind: "$product",
            },
            {
                $group: {
                    _id: "$product.category",
                    totalRevenue: {
                        $sum: { $multiply: ["$items.quantity", "$product.price"] },
                    },
                    totalQuantitySold: {
                        $sum: "$items.quantity",
                    },
                },
            },

            {
                $sort: { totalRevenue: -1 },
            },
        ];
        const results = await Order.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Lookups
// Get recent 5 orders with full user details
exports.getOrdersWithUsers = async (req, res) => {
    try {
        const pipelines = [
            {
                $sort: { date: -1 },
            },
            {
                $limit: 5,
            },
            {
                $lookup: {
                    from: "users",
                    localField: "userId",
                    foreignField: "_id",
                    as: "userDetails",
                },
            },
            {
                $unwind: "$userDetails",
            },
            {
                $project: {
                    _id: 1,
                    date: 1,
                    status: 1,
                    "userDetails.name": 1,
                    "userDetails.email": 1,
                    itemCount: { $size: "$items" },
                },
            },
        ];

        const results = await Order.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Unwind and Complex Grouping (Top Spenders)
// Calculate total spend for each user
exports.getTopSpenders = async (req, res) => {
    try {
        const pipelines = [
            { $unwind: "$items" },
            {
                $lookup: {
                    from: "products",
                    localField: "items.productId",
                    foreignField: "_id",
                    as: "product",
                },
            },
            { $unwind: "$product" },
            {
                $group: {
                    _id: "$userId",
                    totalSpend: {
                        $sum: { $multiply: ["$items.quantity", "$product.price"] },
                    },
                    totalOrders: { $addToSet: "$_id" }, // Collect unique order IDs to count them
                },
            },
            {
                $addFields: {
                    totalOrdersCount: { $size: "$totalOrders" },
                },
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user",
                },
            },
            { $unwind: "$user" },
            {
                $project: {
                    _id: 0,
                    name: "$user.name",
                    email: "$user.email",
                    totalSpend: 1,
                    ordersCount: "$totalOrdersCount",
                },
            },
            { $sort: { totalSpend: -1 } },

            { $limit: 7 },
        ];

        const results = await Order.aggregate(pipelines);
        res.json(results);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

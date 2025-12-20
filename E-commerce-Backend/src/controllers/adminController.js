import userModel from '../models/Users.js'
import orderModel from "../models/Orders.js";

const getAllusers = async (req, res) => {
  try {
    const allUsers = await userModel.find();
    if (!allUsers || allUsers.length === 0) {
      return res.status(404).json({
        status: 404,
        message: 'no any users yet'
      })
    }
    res.status(200).json({
      status: 200,
      message: 'users fetched successfully',
      users: allUsers
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      error: error.message
    })
  }
}

const changeUserStatus = async (req, res) => {
  try {
    const _id = req.params.id;
    const { status } = req.body;
    const updatedStatus = await userModel.findByIdAndUpdate(_id, { status })
    if (!updatedStatus) {
      return res.status(404).json({
        status: 404,
        message: 'user not found'
      })
    }
    res.status(200).json({
      status: 200,
      message: 'user status updated successfully',
      users: updatedStatus
    })
  } catch (error) {
    return res.status(500).json({
      status: 500,
      error: error.message
    })
  }
}



const getSalesReport = async (req, res) => {
  try {
    //  Overall Summary
    const summary = await orderModel.aggregate([
      {
        $group: {
          _id: null,
          totalOrders: { $sum: 1 },
          totalRevenue: { $sum: "$totalAmount" },
          totalSalesQuantity: { $sum: { $sum: "$products.quantity" } },
        }
      }
    ]);

    //  Top Selling Products
    const topProducts = await orderModel.aggregate([
      { $unwind: "$products" },
      {
        $group: {
          _id: "$products.productId",
          productName: { $first: "$products.productName" },
          totalQuantitySold: { $sum: "$products.quantity" },
          totalRevenue: {
            $sum: {
              $multiply: ["$products.quantity", "$products.price"]
            }
          }
        }
      },
      { $sort: { totalQuantitySold: -1 } },
      { $limit: 5 }
    ]);

    //  Sales By Date (Daily)
    const dailySales = await orderModel.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    // Sales by Month
    const monthlySales = await orderModel.aggregate([
      {
        $group: {
          _id: {$dateToString: { format: "%B %Y", date: "$createdAt" }},
          totalRevenue: { $sum: "$totalAmount" },
          totalOrders: { $sum: 1 }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    return res.status(200).json({
      status: 200,
      summary: summary[0] || {},
      topProducts,
      dailySales,
      monthlySales
    });

  } catch (error) {
    console.log("Report Error:", error);
    res.status(500).json({
      status: 500,
      message: "Failed to fetch sales report",
      error: error.message,
    });
  }
};

export { getAllusers, changeUserStatus, getSalesReport }
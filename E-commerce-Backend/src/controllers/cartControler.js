import cartModel from "../models/Cart.js";

const addToCart = async (req, res) => {
    try {
        const { name, description, price, quantity, productId, userId,cartImage } = req.body;
       
        let existingItem = await cartModel.findOne({ productId, userId });

        if (existingItem) {

            existingItem.quantity += 1;
            existingItem.price = existingItem.quantity * price;

            await existingItem.save();

            return res.status(200).json({
                status: 200,
                message: "Cart updated",
                cart: existingItem
            });
        }

        //  Create new cart item
        const newCart = new cartModel({
            name,
            description,
            price,
            quantity,
            productId,
            userId,
            cartImage
        });

        await newCart.save();

        res.status(201).json({
            status: 201,
            message: "Cart added successfully",
            cart: newCart
        });

    } catch (error) {
        res.status(500).json({
            status: 500,
            message: error.message
        });
    }
};

const getCartByUserId=async (req,res)=>{
    try {
        const userId=req.params.id
        if(!userId){
            return res.status(404).json({
                status:404,
                message:'user not found',
            })
        }
        const carts=await cartModel.find({userId})
        res.status(200).json({
            status: 200,
            message: "Cart fetched successfully",
            cart: carts
        });
    } catch (error) {
        res.status(500).json({
            status: 500,
            message: error.message,
        });
    }
}

const removeFromCart = async (req, res) => {
  try {
    const cartId = req.params.id;
    const existingCart = await cartModel.findById(cartId);
    if (!existingCart) {
      return res.status(404).json({
        status: 404,
        message: "Cart item not found",
      });
    }

    if (existingCart.quantity > 1) {

      //  Maintain original price
      const singlePrice = existingCart.price / existingCart.quantity;

      existingCart.quantity -= 1;
      existingCart.price = singlePrice * existingCart.quantity;

      await existingCart.save();

      return res.status(200).json({
        status: 200,
        message: "Cart quantity reduced",
        cartItem: existingCart
      });
    }

    // If only 1 left → delete item
    await cartModel.findByIdAndDelete(cartId);

    return res.status(200).json({
      status: 200,
      message: "Cart deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};


const deleteCart = async (req, res) => {
  try {
    const cartId = req.params.cartId;
    const existingCart = await cartModel.findById(cartId);
    if (!existingCart) {
      return res.status(404).json({
        status: 404,
        message: "Cart item not found",
      });
    }
    await cartModel.findByIdAndDelete(cartId);
    return res.status(200).json({
      status: 200,
      message: "Cart deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
};

export { addToCart,getCartByUserId,removeFromCart,deleteCart };

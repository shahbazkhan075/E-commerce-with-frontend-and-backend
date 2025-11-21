import productModel from '../models/Products.js'
const addProducts = async (req, res) => {
    try {
        const { name, description, price, stock, categoryId } = req.body;
        const image = req.file?req.file.filename:null;
        const newProduct = new productModel({
            name,
            description,
            price,
            stock,
            categoryId,
            image
        })
        await newProduct.save();
        res.status(201).json({
            status: 201,
            message: 'product added successfully',
            product: newProduct
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message,
        })
    }
}

const getAllProducts = async (req, res) => {
    try {
        const allProducts = await productModel.find();
        if (!allProducts) {
            return res.status(404).json({
                status: 404,
                message: 'No any products found yet'
            })
        }
        res.status(200).json({
            status: 200,
            products: allProducts
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message,
        })
    }
}

const getProductsById = async (req, res) => {
  try {
    const productId = req.params.id;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        status: 404,
        message: 'Product not found'
      });
    }

    return res.status(200).json({
      status: 200,
      product
    });

  } catch (error) {
    return res.status(500).json({
      status: 500,
      error: error.message,
    });
  }
};

const updateProducts = async (req, res) => {
    try {
        const _id = req.params.id;
        const { description, price, stock } = req.body

        const upadatedProduct = await productModel.findByIdAndUpdate(
            _id,
            { description, price, stock },
            { new: true }
        )
        console.log('hii');

        if (!upadatedProduct) {
            return res.status(404).json({
                status: 404,
                message: 'product not found'
            })
        }
        res.status(200).json({
            status: 200,
            message: 'products details updated successfully',
            products: upadatedProduct
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message,
        })
    }
}
const deleteProduct = async (req, res) => {
    try {
        const _id = req.params.id;
        const deletedProduct = await productModel.findByIdAndDelete(_id);
        if (!deletedProduct) {
            return res.status(404).json({
                status: 404,
                message: 'product not found'
            })
        }
        res.status(200).json({
            status: 200,
            message: 'product deleted successfully'
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            error: error.message,
        })
    }
}
export { addProducts, getAllProducts, updateProducts, deleteProduct,getProductsById }
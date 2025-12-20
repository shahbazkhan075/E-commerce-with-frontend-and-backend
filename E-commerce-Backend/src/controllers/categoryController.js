import categoryModel from "../models/Categories.js";

const addCategory = async (req, res) => {
    try {
        const { name } = req.body;
        const newCategory = new categoryModel({ name })
        await newCategory.save()
        res.status(201).json({
            status: 201,
            message: 'category added successfully',
            category:newCategory
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: error.message,
        })
    }
}
const getAllCategory = async (req, res) => {
    try {
        const allCategory = await categoryModel.find();
        if (!allCategory) {
            return res.status(404).json({
                status: 404,
                message: 'no any category yet'
            })
        }
        res.status(200).json({
            status: 200,
            category: allCategory
        })
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: error.message,
        })
    }
}


const deleteCategory = async (req, res) => {
    try {
        const _id = req.params.id;

        const delCategory = await categoryModel.findByIdAndDelete(_id);
        if (!delCategory) {
            return res.status(404).json({
                status: 404,
                message: 'category not found'
            })
        }
        return res.status(200).json({
            status: 200,
            message: 'Category deleted successfully',
            category: delCategory
        });
    } catch (error) {
        return res.status(500).json({
            status: 500,
            message: error.message,
        });
    }
};

export { addCategory, getAllCategory, deleteCategory };

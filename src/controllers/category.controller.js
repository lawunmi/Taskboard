import categoryModel from "../models/category.model.js";
import { sendSuccessResponse, sendErrorResponse } from "../utils/response.js";

const createCategory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, description } = req.body;

    // Validate required fields
    if (!name) {
      return sendErrorResponse(res, 400, "Name is required");
    }

    const existingCategory = await categoryModel.findOne({
      owner: userId,
      name,
    });
    if (existingCategory) {
      return sendErrorResponse(
        res,
        409,
        `Category name '${name}' for this user already exists`
      );
    }

    // Create new category
    const newCategory = new categoryModel({ owner: userId, name, description });
    const savedCategory = await newCategory.save();

    const { __v, ...categoryInfo } = savedCategory.toObject();

    return sendSuccessResponse(
      res,
      201,
      "Category created successfully",
      categoryInfo
    );
  } catch (error) {
    next(error);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const categoryUpdate = req.body;

    if (categoryUpdate.name) {
      const existingCategory = await categoryModel.findOne({
        owner: userId,
        name: categoryUpdate.name,
      });
      if (existingCategory) {
        return sendErrorResponse(
          res,
          409,
          `Category name '${categoryUpdate.name}' for this user already exists`
        );
      }
    }

    // Update category in database
    const updatedCategory = await categoryModel.findByIdAndUpdate(
      { _id: id, owner: userId },
      { ...categoryUpdate },
      {
        new: true,
      }
    );

    if (!updatedCategory) {
      return sendErrorResponse(res, 404, "Category not found");
    }

    const { __v, ...categoryInfo } = updatedCategory.toObject();

    return sendSuccessResponse(
      res,
      201,
      "Category updated successfully",
      categoryInfo
    );
  } catch (error) {
    next(error);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const category = await categoryModel.findOne({ _id: id, owner: userId });

    if (!category) {
      sendErrorResponse(res, 404, "Category not found");
    }

    await categoryModel.findByIdAndDelete(id);

    return sendSuccessResponse(res, 200, "Category deleted successfully");
  } catch (error) {
    next(error);
  }
};

const getAllCategories = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const categories = await categoryModel
      .find({ owner: userId }, "-_id -__v -owner")
      .sort({ createdAt: -1 });

    return sendSuccessResponse(
      res,
      200,
      "Categories retrieved successfully",
      categories
    );
  } catch (error) {
    next(error);
  }
};

const getCategory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const category = await categoryModel.findOne(
      { _id: id, owner: userId },
      "-_id -__v -owner"
    );

    if (!category) {
      return sendErrorResponse(res, 404, "Category not found");
    }

    return sendSuccessResponse(
      res,
      200,
      "Category retrieved successfully",
      category
    );
  } catch (error) {
    next(error);
  }
};

export {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
  getCategory,
};

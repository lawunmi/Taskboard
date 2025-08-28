import taskModel from "../models/task.model.js";
import categoryModel from "../models/category.model.js";
import { sendErrorResponse, sendSuccessResponse } from "../utils/response.js";

const createTask = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const payload = req.body;

    if (payload.category) {
      const category = await categoryModel.findOne({
        _id: payload.category,
        owner: userId,
      });

      if (!category) {
        return sendErrorResponse(res, 400, "Category does not exist");
      }
    }

    if (payload.title) {
      const existingTitle = await taskModel.findOne({
        title: payload.title,
        owner: userId,
        category: payload.category,
      });
      if (existingTitle) {
        return sendErrorResponse(
          res,
          400,
          `Title '${payload.title}' already exists as a task in this category`
        );
      }
    }

    const newTask = new taskModel({ owner: userId, ...payload });
    const savedPost = await newTask.save();

    return sendSuccessResponse(
      res,
      201,
      "Task created successfully",
      savedPost
    );
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const taskUpdate = req.body;

    const existingTask = await taskModel.findOne({ _id: id, owner: userId });
    if (!existingTask) {
      return sendErrorResponse(res, 409, "Task not found");
    }

    if (existingTask.status === "completed") {
      return sendErrorResponse(res, 400, "Completed task cannot be updated");
    }

    // Validate category if a new one is provided
    if (taskUpdate.category) {
      const categoryExists = await categoryModel.findOne({
        _id: taskUpdate.category,
        owner: userId,
      });
      if (!categoryExists) {
        return sendErrorResponse(res, 400, "Category does not exist");
      }
    }

    // Update category in database
    const updatedTask = await taskModel.findByIdAndUpdate(
      { _id: id, owner: userId },
      { ...taskUpdate },
      {
        new: true,
      }
    );

    if (!updatedTask) {
      return sendErrorResponse(res, 404, "Task not found");
    }

    const { __v, ...taskInfo } = updatedTask.toObject();

    return sendSuccessResponse(res, 201, "Task updated successfully", taskInfo);
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const task = await taskModel.findOne({ _id: id, owner: userId });

    if (!task) {
      return sendErrorResponse(res, 404, "Task not found");
    }

    await taskModel.findByIdAndDelete(id);

    return sendSuccessResponse(res, 200, "Task deleted successfully");
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const tasks = await taskModel
      .find({ owner: userId }, "-_id -__v -owner")
      .sort({ createdAt: -1 });

    return sendSuccessResponse(res, 200, "Tasks retrieved successfully", tasks);
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const task = await taskModel.findOne(
      { _id: id, owner: userId },
      "-_id -__v -owner"
    );

    if (!task) {
      return sendErrorResponse(res, 404, "Task not found");
    }

    return sendSuccessResponse(res, 200, "Task retrieved successfully", task);
  } catch (error) {
    next(error);
  }
};

const getTasksByCategory = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const categoryExists = await taskModel.findOne({
      category: id,
      owner: userId,
    });
    if (!categoryExists) {
      return sendErrorResponse(res, 400, "Category does not exist");
    }

    const tasks = await taskModel
      .find({ owner: userId, category: id }, "-_id -__v -owner")
      .sort({ createdAt: -1 });

    return sendSuccessResponse(res, 200, "Tasks retrieved successfully", tasks);
  } catch (error) {
    next(error);
  }
};

const updateTaskStatus = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { status } = req.body;

    const existingTask = await taskModel.findOne({
      _id: id,
      owner: userId,
    });

    if (!existingTask) {
      return sendErrorResponse(res, 400, "Task not found");
    }

    const updatedStatus = await taskModel.findOneAndUpdate(
      { _id: id, owner: userId },
      { status },
      { new: true, runValidators: true }
    );

    return sendSuccessResponse(res, 200, "Status updated", updatedStatus);
  } catch (error) {
    next(error);
  }
};

export {
  createTask,
  updateTask,
  deleteTask,
  getTasks,
  getTask,
  getTasksByCategory,
  updateTaskStatus,
};

const Tasks = require('../models/tasks');
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Tasks.find({});
    res.status(200).json({ tasks });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;
    const task = await Tasks.findOne({ _id: taskID });
    if (!task) {
      return res.status(404).json({ message: `No task with id ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const createTask = async (req, res) => {
  try {
    const task = await Tasks.create(req.body);
    res.status(201).json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;
    const task = await Tasks.findOneAndDelete({ _id: taskID });
    if (!task) {
      return res.status(404).json({ messgae: `No task with id ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const updateTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;
    const task = await Tasks.findOneAndUpdate({ _id: taskID }, req.body, { returnDocument: 'after', runValidators: true });
    if (!task) {
      return res.status(404).json({ message: `No task with id ${taskID}` });
    }
    res.status(200).json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const searchTasks = async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword || !keyword.trim()) {
      return res.status(400).json({
        message: 'Please provide a search keyword'
      });
    }

    const search = keyword.trim();

    const tasks = await Tasks.find({
      $or: [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    });

    res.status(200).json({ tasks });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const FavouriteTasks = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Tasks.findOne({ _id: id });
    if (!task) {
      return res.status(404).json({ message: `No task with id ${id}` });
    }
    task.isFavourite = !task.isFavourite;
    await task.save();
    res.status(200).json({ task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getFavouriteTasks = async (req, res) => {
  try {
    const tasks = await Tasks.find({ isFavourite: true });
    res.status(200).json({ tasks })
  }
  catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}
const getCategory = async (req, res) => {
  try {
    const { category } = req.query;
    const tasks = await Tasks.find({
      category: category
    })
    res.status(200).json({ tasks });
  } catch (err) {
    res.status(500).json({
      message: err.message
    })
  }

}

const sorting = async (req, res) => {
  try {
    const { order } = req.query;
    const tasks = await Tasks.find().sort({
      createdAt: Number(order)
    });
    res.status(200).json(
      { tasks }
    )
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
const getFilterTasks = async (req, res) => {
  try {
    const { category, isFavourite, order } = req.query;
    const filter = {};
    if (isFavourite === "true") {
      filter.isFavourite = true;
    }
    if (category) {
      filter.category = category
    }
    const tasks = await Tasks.find(filter).sort({
      createdAt: Number(order) || -1
    })
    res.status(200).json({ tasks })
  } catch (err) {
    res.status(500).json({ err });
  }
}


module.exports = { getAllTasks, getTask, createTask, deleteTask, updateTask, searchTasks, getFavouriteTasks, FavouriteTasks, getCategory, sorting, getFilterTasks };
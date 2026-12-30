const express = require('express');
const router = express.Router();
const { getAllTasks, getTask, createTask, deleteTask, updateTask, searchTasks, getFavouriteTasks, FavouriteTasks, getCategory, sorting, getFilterTasks } = require('../controller/tasks');
router.route('/search').get(searchTasks);
router.route('/').get(getAllTasks);
router.route('/favourite').get(getFavouriteTasks);
router.route('/category').get(getCategory);
router.route('/sort').get(sorting);
router.route('/filter').get(getFilterTasks);
router.route('/:id').get(getTask);
router.route('/').post(createTask);
router.route('/:id').delete(deleteTask);
router.route('/:id').patch(updateTask);
router.route('/favourite/:id').patch(FavouriteTasks);


module.exports = router;
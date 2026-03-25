
module.exports.index = (req, res) => {
  try {
    const response = [
      {
        id: "random-id",
        title: "title task"
      },
      {
        id: "random-id",
        title: "title task"
      }
    ]
    res.status(200).json({
      data: response
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error: ${error.message}`
    });
  }
}

module.exports.createTask = (req, res) => {
  try {
    const { title } = req.body

    const response = {
      id: "radom-id",
      title,
      completed: false
    }

    res.status(201).json({
      data: response
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error: ${error.message}`
    });
  }
}

module.exports.getTask = (req, res) => {
  try {
    const id = req.params.id

    const response = {
      id,
      title: "title task by id"
    }

    res.status(200).json({
      data: response
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error: ${error.message}`
    });
  }
}

module.exports.updateTask = (req, res) => {
  try {
    const id = req.params.id
    const { title } = req.body

    const response = {
      id,
      title: title
    }

    res.status(200).json({
      data: response
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error: ${error.message}`
    });
  }
}

module.exports.deleteTask = (req, res) => {
  try {
    const id = req.params.id

    res.status(200).json({
      message: `Delete task with id ${id} successfully`,
      data: null
    });
  } catch (error) {
    res.status(500).json({
      message: `Internal server error: ${error.message}`
    });
  }
}
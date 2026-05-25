import Habit from "../models/habit.js";
import habitLog from "../models/habitLob.js";

export const getHabits = async (req, res) => {
  try {
    const { includeArchived } = req.query;
    const filter = { userId: req.user._id };
    if (includeArchived !== "true") filter.isArchived = false;
    const habits = await Habit.find(filter).sort({ order: 1, createdAt: 1 });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createHabit = async (req, res) => {
  try {
    const { name, description, frequency, category, targetDays, color, icon } =
      req.body;
    if (!name)
      return res.status(400).json({ message: "Habit Name is required" });

    const count = await Habit.countDocuments({ userId: req.user._id });
    const habit = await Habit.create({
      userId: req.user._id,
      name,
      description,
      frequency,
      category,
      targetDays,
      color,
      icon,
      order: count,
    });
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });
    if (!habit) return res.status(404).json({ message: "Habit not found" });

    const fields = [
      "name",
      "description",
      "category",
      "frequency",
      "targetDays",
      "color",
      "icon",
      "order",
    ];
    for (const f of fields) {
      if (req.body[f] !== undefined) habit[f] = req.body[f];
    }
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).message({ message: err.message });
  }
};

export const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    await HabitLog.deleteMany({
      habitId: habit._id,
      userId: req.user._id,
    });

    return res.json({ message: "Habit deleted" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

export const reorderHabits = async (req, res) => {
  try {
    const { order } = req.body;
    if (!Array.isArray(order))
      return res
        .status(400)
        .json({ message: "Order must be an array of habit IDs" });
    await Promise.all(
      order.map((id, index) =>
        Habit.findOneAndUpdate(
          { _id: id, userId: req.user._id },
          { $set: { order: index } },
        ),
      ),
    );
    res.json({ message: "Habits Reordered" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const archiveHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user._id,
      },
      {
        isArchived: true,
      },
      {
        new: true,
      },
    );

    if (!habit) {
      return res.status(404).json({
        message: "Habit not found",
      });
    }

    res.status(200).json({
      message: "Habit archived successfully",
      habit,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

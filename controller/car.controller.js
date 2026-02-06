const { Car } = require("../models");


exports.createCar = async (req, res) => {
  try {
    const { brand, model, year, price } = req.body;

    if (!brand || !model || !year || !price) {
      return res.status(400).json({
        message: "Barcha maydonlar to‘ldirilishi shart",
      });
    }

    const car = await Car.create({
      brand,
      model,
      year,
      price,
    });

    res.status(201).json({
      message: "Mashina muvaffaqiyatli qo‘shildi",
      data: car,
    });
  } catch (error) {
    res.status(500).json({
      message: "Xatolik yuz berdi",
      error: error.message,
    });
  }
};


exports.getCars = async (req, res) => {
  try {
    const cars = await Car.findAll();

    res.status(200).json({
      count: cars.length,
      data: cars,
    });
  } catch (error) {
    res.status(500).json({
      message: "Xatolik yuz berdi",
      error: error.message,
    });
  }
};


exports.getCarById = async (req, res) => {
  try {
    const { id } = req.params;

    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({
        message: "Mashina topilmadi",
      });
    }

    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({
      message: "Xatolik yuz berdi",
      error: error.message,
    });
  }
};


exports.updateCar = async (req, res) => {
  try {
    const { id } = req.params;

    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({
        message: "Mashina topilmadi",
      });
    }

    const { brand, model, year, price } = req.body;

    await car.update({
      brand: brand ?? car.brand,
      model: model ?? car.model,
      year: year ?? car.year,
      price: price ?? car.price,
    });

    res.status(200).json({
      message: "Mashina muvaffaqiyatli yangilandi",
      data: car,
    });
  } catch (error) {
    res.status(500).json({
      message: "Xatolik yuz berdi",
      error: error.message,
    });
  }
};


exports.deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({
        message: "Mashina topilmadi",
      });
    }

    await car.destroy();

    res.status(200).json({
      message: "Mashina muvaffaqiyatli o‘chirildi",
    });
  } catch (error) {
    res.status(500).json({
      message: "Xatolik yuz berdi",
      error: error.message,
    });
  }
};

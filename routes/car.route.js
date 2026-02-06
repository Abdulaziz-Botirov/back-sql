const express = require("express");
const cars = express.Router();
const carController = require("../controller/car.controller");

/**
 * @swagger
 * tags:
 *   - name: Car
 *     description: Mashinalarni boshqarish tizimi
 */

/**
 * @swagger
 * /cars:
 *   post:
 *     tags:
 *       - Car
 *     summary: Yangi mashina qo‘shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - brand
 *               - model
 *               - year
 *               - price
 *             properties:
 *               brand:
 *                 type: string
 *                 example: "BMW"
 *               model:
 *                 type: string
 *                 example: "M5"
 *               year:
 *                 type: integer
 *                 example: 2022
 *               price:
 *                 type: integer
 *                 example: 85000
 *     responses:
 *       201:
 *         description: Mashina muvaffaqiyatli qo‘shildi
 *       400:
 *         description: Validatsiya xatosi
 */
cars.post("/", carController.createCar);

/**
 * @swagger
 * /cars:
 *   get:
 *     tags:
 *       - Car
 *     summary: Barcha mashinalarni olish
 *     responses:
 *       200:
 *         description: Mashinalar ro‘yxati
 */
cars.get("/", carController.getCars);

/**
 * @swagger
 * /cars/{id}:
 *   get:
 *     tags:
 *       - Car
 *     summary: ID orqali mashinani olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mashina topildi
 *       404:
 *         description: Mashina topilmadi
 */
cars.get("/:id", carController.getCarById);
 
/**
 * @swagger
 * /cars/{id}:
 *   put:
 *     tags:
 *       - Car
 *     summary: Mashinani yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               brand:
 *                 type: string
 *               model:
 *                 type: string
 *               year:
 *                 type: integer
 *               price:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Mashina muvaffaqiyatli yangilandi
 */
cars.put("/:id", carController.updateCar);

/**
 * @swagger
 * /cars/{id}:
 *   delete:
 *     tags:
 *       - Car
 *     summary: Mashinani o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mashina o‘chirildi
 */
cars.delete("/:id", carController.deleteCar);

module.exports = cars;


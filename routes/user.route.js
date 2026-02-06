const express = require("express");
const users = express.Router();
const userController = require("../controller/user.controller");
const { Customer } = require("./customer.route");
const { Car } = require("./car.route");



/**
 * @swagger
 * tags:
 *   name: User
 *   description: User management
 */

/**
 * @swagger
 * /users:
 *   post:
 *     tags: [User]
 *     summary: Yangi foydalanuvchi yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - customer_id
 *               - car_id
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               customer_id:
 *                 type: integer
 *               car_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Foydalanuvchi muvaffaqiyatli yaratildi
 *       400:
 *         description: Ma'lumot xato kiritilgan
 *       500:
 *         description: Serverda xatolik bor
 */
users.post("/", userController.createUser);

/**
 * @swagger
 * /users:
 *   get:
 *     tags: [User]
 *     summary: Barcha userlarni olish
 *     responses:
 *       200:
 *         description: Barcha userlar ro'yxati
 *       500:
 *         description: Serverda muammo
 */
users.get("/", userController.getUsers);

/**
* @swagger
* /users/search:
*   get:
*     tags: [User]
*     summary: Name yoki email orqali qidirish
*     parameters:
*       - in: query
*         name: query
*         required: true
*         schema:
*           type: string
*         description: Qidiruv so'zi
*     responses:
*       200:
*         description: Topilgan foydalanuvchilar
*       400:
*         description: Qidiruv kaliti bo'sh bo'lishi mumkin emas
*       500:
*         description: Serverda muammo
*/
users.get("/search", userController.searchUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     tags: [User]
 *     summary: Bitta user ma'lumotini olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Foydalanuvchi IDsi
 *     responses:
 *       200:
 *         description: Foydalanuvchi topildi
 *       404:
 *         description: Foydalanuvchi topilmadi
 *       500:
 *         description: Serverda muammo
 */
users.get("/:id", userController.getUserById);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     tags: [User]
 *     summary: Userni yangilash (ID orqali)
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
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               customer_id:
 *                 type: integer
 *               car_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: User muvaffaqiyatli yangilandi
 *       404:
 *         description: User topilmadi
 *       500:
 *         description: Serverda xatolik
 */
users.put("/:id", userController.updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     tags: [User]
 *     summary: Userni o'chirish (ID orqali)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: User muvaffaqiyatli o'chirildi
 *       404:
 *         description: User topilmadi
 *       500:
 *         description: Serverda muammo
 */
users.delete("/:id", userController.deleteUser);



module.exports = users;

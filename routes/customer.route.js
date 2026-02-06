const express = require("express");
const router = express.Router();
const customerController = require("../controller/customer.controller");

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Mijozlarni boshqarish (Customer management)
 */


/**
 * @swagger
 * /customers:
 *   post:
 *     tags: [Customers]
 *     summary: Yangi mijoz yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - address
 *             properties:
 *               name:
 *                 type: string
 *              
 *               email:
 *                 type: string
 *                
 *               address:
 *                 type: string
 *                
 *     responses:
 *       201:
 *         description: Mijoz muvaffaqiyatli yaratildi
 *       400:
 *         description: Ma'lumot xato kiritilgan yoki email band
 *       500:
 *         description: Serverda xatolik
 */
 router.post("/", customerController.createCustomer);


 /**
  * @swagger
  * /customers:
  *   get:
  *     tags: [Customers]
  *     summary: Barcha mijozlarni olish
  *     responses:
  *       200:
  *         description: Barcha mijozlar ro'yxati
  *       500:
  *         description: Serverda muammo
  */
 router.get("/", customerController.getCustomers);
 

 /**
  * @swagger
  * /customers/search:
  *   get:
  *     tags: [Customers]
  *     summary: Ism, email yoki manzil orqali qidirish
  *     parameters:
  *       - in: query
  *         name: query
  *         required: true
  *         schema:
  *           type: string
  *         description: Qidiruv so'zi
  *     responses:
  *       200:
  *         description: Topilgan mijozlar ro'yxati
  *       400:
  *         description: Qidiruv so'zi kiritilmagan
  *       500:
  *         description: Serverda xatolik
  */
 router.get("/search", customerController.searchCustomers);


 /**
  * @swagger
  * /customers/{id}:
  *   get:
  *     tags: [Customers]
  *     summary: Bitta mijoz ma'lumotini ID orqali olish
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: integer
  *         description: Mijoz IDsi
  *     responses:
  *       200:
  *         description: Mijoz topildi
  *       404:
  *         description: Mijoz topilmadi
  *       500:
  *         description: Serverda muammo
  */
 router.get("/:id", customerController.getCustomerById);
 

 /**
  * @swagger
  * /customers/{id}:
  *   put:
  *     tags: [Customers]
  *     summary: Mijoz ma'lumotlarini yangilash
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
  *               address:
  *                 type: string
  *     responses:
  *       200:
  *         description: Ma'lumotlar muvaffaqiyatli yangilandi
  *       404:
  *         description: Mijoz topilmadi
  *       500:
  *         description: Serverda xatolik
  */
 router.put("/:id", customerController.updateCustomer);
 

 /**
  * @swagger
  * /customers/{id}:
  *   delete:
  *     tags: [Customers]
  *     summary: Mijozni o'chirish
  *     parameters:
  *       - in: path
  *         name: id
  *         required: true
  *         schema:
  *           type: integer
  *     responses:
  *       200:
  *         description: Mijoz muvaffaqiyatli o'chirildi
  *       404:
  *         description: Mijoz topilmadi
  *       500:
  *         description: Serverda muammo
  */
 router.delete("/:id", customerController.deleteCustomer);
 

module.exports = router;
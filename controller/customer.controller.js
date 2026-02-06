const { Customer } = require("../models"); 
const { Op } = require("sequelize");


exports.createCustomer = async (req, res) => {
    try {
        const customer = await Customer.create(req.body);
        res.status(201).send(customer);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.findAll();
        res.status(200).send(customers);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id, {
            include: [
                {
                    model: Customer,
                    as: 'user_customer' 
                }
            ]
        });
        if (!customer) return res.status(404).send("Mijoz topilmadi");
        res.status(200).send(customer);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).send("Mijoz topilmadi");

        await customer.update(req.body);
        res.status(200).send(customer);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).send("Mijoz topilmadi");

        await customer.destroy();
        res.status(200).send({ message: "Mijoz muvaffaqiyatli o'chirildi" });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.searchCustomers = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Qidiruv so'zi yuborilmadi");
        }

        const customers = await Customer.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { email: { [Op.iLike]: `%${query}%` } },
                    { address: { [Op.iLike]: `%${query}%` } }
                ],
            },
        });

        res.status(200).send(customers);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
const { Car } = require("../models/carSchema");
const { Customer } = require("../models/customerSchema");
const { User } = require("../models/");
const { validateUser } = require("../validation/userValidation"); 
const { Op } = require("sequelize");

exports.createUser = async (req, res) => {
    try {
     
        const { error } = validateUser(req.body); 
        if (error) return res.status(400).send(error.details[0].message);

        const user = await User.create(req.body);
        res.status(201).send(user);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


exports.getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
 

exports.getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id, {
            include: [
                {
                    model:Customer,
                    as: 'customer'
                },
                {
                    model:Car,
                    as: 'car'
                }
            ]
        });
        if (!user) return res.status(404).send("User not found");
        res.status(200).send(user);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


exports.updateUser = async (req, res) => {
    try {
        const { error } = validateUser(req.body);
        if (error) return res.status(400).send(error.details[0].message);

        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).send("User topilmadi");

        await user.update(req.body);
        res.status(200).send(user);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).send("User topilmadi");

        await user.destroy();
        res.status(200).send({ message: "User muvaffaqiyatli o'chirildi" });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};


exports.searchUsers = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).send("Search query is required");
        }

        const users = await User.findAll({
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } }
                    
                ],
            },
        });

        res.status(200).send(users);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};



import bcrypt from "bcryptjs";

import User from "../models/User.js";

import generateToken from "../utils/generateToken.js";


// =============================
// Register User
// =============================

export const registerUser = async (req, res) => {

    try {

        const {

            name,

            email,

            password

        } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({

                success: false,

                message: "All fields are required"

            });

        }

        const userExists = await User.findOne({

            email

        });

        if (userExists) {

            return res.status(400).json({

                success: false,

                message: "User already exists"

            });

        }

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(

            password,

            salt

        );

        const user = await User.create({

            name,

            email,

            password: hashedPassword

        });

        return res.status(201).json({

            success: true,

            _id: user._id,

            name: user.name,

            email: user.email,

            token: generateToken(user._id)

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =============================
// Login User
// =============================

export const loginUser = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await User.findOne({

            email

        });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email"

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Password"

            });

        }

        return res.status(200).json({

            success: true,

            _id: user._id,

            name: user.name,

            email: user.email,

            token: generateToken(user._id)

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =============================
// User Profile
// =============================

export const getProfile = async (req, res) => {

    try {

        const user = await User.findById(

            req.user._id

        ).select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User Not Found"

            });

        }

        return res.status(200).json({

            success: true,

            user

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =============================
// Update Profile
// =============================

export const updateProfile = async (req, res) => {

    try {

        const user = await User.findById(

            req.user._id

        );

        if (!user) {

            return res.status(404).json({

                success: false,

                message: "User Not Found"

            });

        }

        user.name = req.body.name || user.name;

        user.email = req.body.email || user.email;

        if (req.body.password) {

            const salt = await bcrypt.genSalt(10);

            user.password = await bcrypt.hash(

                req.body.password,

                salt

            );

        }

        await user.save();

        return res.status(200).json({

            success: true,

            message: "Profile Updated",

            token: generateToken(user._id),

            user

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            success: false,

            message: error.message

        });

    }

};
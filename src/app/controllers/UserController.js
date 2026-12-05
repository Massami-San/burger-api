import bcrypt from "bcryptjs";
import { v4 } from "uuid";
import * as Yup from "yup";
import User from "../models/User.js";

class UserController {
	async store(req, res) {
		const schema = Yup.object()
			.shape({
				name: Yup.string().required(),
				email: Yup.string().email().required(),
				password: Yup.string().required(),
			})
			.required();

		try {
			await schema.validate(req.body, { abortEarly: false, strict: true });

			const { name, email, password } = req.body;

			const userExists = await User.findOne({ where: { email } });
			if (userExists) {
				return res.status(400).json({ error: "User already exists" });
			}

			const passwordHash = await bcrypt.hash(password, 10);

			const user = await User.create({
				name,
				email,
				passwordHash,
				admin: false, // nunca aceitar admin vindo de quem se cadastra
				id: v4(),
			});

			return res.status(201).json({
				id: user.id,
				name: user.name,
				email: user.email,
				admin: user.admin,
			});
		} catch (err) {
			if (err instanceof Yup.ValidationError) {
				return res
					.status(400)
					.json({ error: "Validation fails", messages: err.errors });
			}

			console.error(err);
			return res.status(500).json({ error: "Internal server error" });
		}
	}
}

export default new UserController();

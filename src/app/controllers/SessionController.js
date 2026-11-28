import bcrypt from "bcryptjs";
import * as yup from "yup";
import User from "../models/User.js";

class SessionController {
	async store(req, res) {
		const schema = yup.object({
			email: yup.string().email().required(),
			password: yup.string().min(6).required(),
		});

		const isValid = await schema.isValid(req.body, { strict: true });
		const emailOrPasswordIncorrect = () => {
			return res.status(400).json({ error: "Email or password incorrect" });
		};
		if (!isValid) {
			return emailOrPasswordIncorrect();
		}

		const { email, password } = req.body;
		const userExists = await User.findOne({ where: { email } });
		if (!userExists) {
			return emailOrPasswordIncorrect();
		}

		const isPasswordCorrect = await bcrypt.compare(
			password,
			userExists.passwordHash,
		);

		if (!isPasswordCorrect) {
			return emailOrPasswordIncorrect();
		}
		return res.status(200).json({
			id: userExists.id,
			name: userExists.name,
			email: userExists.email,
			admin: userExists.admin,
		});
	}
}

export default new SessionController();

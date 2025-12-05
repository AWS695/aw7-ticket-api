import dotenv from "dotenv";
dotenv.config();

export const login = (req, res) => {
    return res.json({ url: `${process.env.DASHBOARD_URL}/auth/login` });
};

export const logout = (req, res) => {
    req.session.destroy(() => {
        res.json({ message: "Logged out" });
    });
};
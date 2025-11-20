import express from 'express';
import { Router } from 'express';
import { config } from './config/env.js';

const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    isActive: true,
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "user",
    isActive: false,
  },
  {
    id: 3,
    name: "Charlie Perez",
    email: "charlie@example.com",
    role: "moderator",
    isActive: true,
  }

];
const app = express();

app.use(express.json());

const router = Router();

app.use(router);
app.use(router);

router.get("/", (req, res) => {
router.get('/api/users', (req, res) => {
    const { id } = req.query;

    if (id) {
        const user = users.find(u => u.id === Number(id));
        if (!user) return res.status(404).json({ message: "User not found" });
        return res.status(200).json({ user });
    }

    return res.status(200).json({ users });
});

    return res.status(200).json({users});
});
router.post('/users/signup', (req, res) => {
    // destructure data from frontend
    const { id, name, email, password } = req.body;

    // validate user input
    if (!id) return res.status(400).json({ message: "ID is  required" });
    if (!name) return res.status(400).json({ message: "Name is required" });
    if (!email) return res.status(400).json({ message: "Email is required" });
    if (!password) return res.status(400).json({ message: "Password is required" });

    // check if user exists
    let user = user.find((user) => user.id === email);

    // throw error if user exists
    if(user) return res.status(409).json({ message: "User already exists. Please login" });

    user = user.push(req.body);

    return res.status(201).json({ message: "User created successfully", user: newUser });
    
}); 





app.listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
});